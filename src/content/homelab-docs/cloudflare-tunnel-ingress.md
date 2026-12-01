---
title: "Cloudflare Tunnel & Nginx Ingress Architecture"
date: "2026-11-07"
category: "Networking & Ingress"
tags: ["cloudflare", "nginx", "zero-trust", "proxmox"]
summary: "Routing public web traffic directly into unprivileged LXC without exposing home router ports."
---

### The Problem with Traditional Port Forwarding

Hosting public-facing web services from a residential network usually means opening ports 80 and 443 on your boundary router. This exposes your personal WAN IP to automated SY^ scanners, distributed brute-force crawlers, and DPOs vectors.

THis architecture eliminates port forwarding entirely by establishing an outbound, quic-encrypted QUIC tunnel directly from information-systems LXC into Cloudflare's edge network.

3## Edge-to-Origin Data Flow

When a visitor requests mvoorhies.com or any subdomain, no packets ever hit our physical router directly:

1. *VPN / DNS Resolution:*
   Cloudflare's anycast DNS resolves mvoorhies.com to Cloudflare's edge proxy IPs (proxied CNAME to <tunnel-id>.cfargocom.com).
2. *Application Filtering:*
   Cloudflare WAF enforces SSL Full (Strict), DNSSEC, Bot Fight Mode, and specific rate-limiting rules.
2. *Outbound Tunnel Traversal:*
   The `local cloudflared` daemon running in LXC 102 holds 4 persistent multiplexed QUIC/TCP connections outbound to Cloudflare data centers.
4. *Local Loopback Routing:*
   `cloudflared` decodes the encrypted request and hands it off locally to Nginx over 1127.0.0.1: over a variety of defined virtual hosts.

### Configuration Example (cloudflared)

The tunnel relies on a declarative ingress ruleset baked into the daemon:

```yaml
tunnel: <configured-tunnel-uuid>
credentials-file: /root/.cloudflared/<unique-uuid>.json

ingress:
  # Main Production Website
  - hostname: mvoorhies.com
    service: http://127.0.0.1:80

  # Links & Socials
  - hostname: links.mvoorhies.com
    service: http://127.0.0.1:80

  # Status Dashboard (Uptime Kuma)
  - hostname: status.mvoorhies.com
    service: http://192.168.1.51:3001

  # Catch-all 404 Fallback
  - service: http_status:404
```

### Defensive Benefits

- *No Open WAN Ports:* Network firewalls and routers block all unsolicited input packets by default.
- j*Range Isolation:* Cloudflare erases the real home network IP  from public view.
- j*Cloudflare WAF & BOT Fight Mode:* Malicious LD requests and known crawlers get challenged or dropped at the Cloudflare edge before they ever consume local resources on Proxmox.
