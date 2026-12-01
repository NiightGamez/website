---
title: "Hardening Unprivileged Proxmox LXC with Host-Level UFW"
date: "2026-11-06"
category: "Virtualization & Security"
tags: ["proxmox", "ufw", "networking", "lxc"]
summary: "Restricting public edge web ingress from pivoting into internal RFC 1918 management subnets."
---

### Architecture & Isolation Boundary

When hosting an internet-facing reverse proxy inside an unprivileged LXC container, compromised container processes should never have unfettered access across your local LAN.

Public ingress arrives over an encrypted Cloudflare Tunnel directly to Nginx. To prevent lateral movement, we enforce host-level boundary filtering directly on the Proxmox virtual bridge (vmbr0).

### Firewall Ruleset

Drop outbound connections targeting internal private ranges while explicitly allowing DNS and upstream proxy routing:

```bash
# Set baseline policies
ufw default deny incoming
ufw default allow outgoing

# Prevent container from probing internal RFC 1918 subnets
ufw deny out to 192.168.1.0/24
ufw deny out to 10.0.0.0/8
ufw deny out to 172.16.0.0/12

# Explicit pinhole for local recursive DNS (Pi-hole)
ufw allow out to 192.168.1.53 port 53 proto udp
```

### Verification & Telemetry

Verify packet drops with dmesg on the Proxmox host to confirm lateral drops:

```text
[UFW BLOCK] IN=vmbr0 OUT=eth0 SRC=192.168.1.102 DST=192.168.1.1 PROTO=TCP SPT=42100 DPT=8006
```
