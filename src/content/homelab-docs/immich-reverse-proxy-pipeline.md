---
title: "Immich Media Ingest & Nginx Proxying"
date: "2026-11-07"
category: "Media & Proxying"
tags: ["immich", "nginx", "photos", "lxc"]
summary: "Configuring host-level proxying for shared albums, scrubbing CORS problems, and preventing raw exposure."
---

### The Architectural Challenge

Adding a photo gallery to a static website usually requires manually compressing files, renaming them, and committing them into a git repository. This forces repo bloat and creates friendless maintenance whenever you want to post new camera shots.

Instead, we connected our website directly to an internal self-hosted Immich instance running in its own separate Proxmox LXC (CT-104), fetching live metadata from a shared "Showcase" album.

3## Proxy Path Planning

Instead of exposing the entire Immich web user interface to the world, Nginx on the website LXC (CT-102) provides_ an internal reverse proxy called /immich-api/ that points across our internal LXC networking straight to Immich's API endpoints:

- *frontend requests:* `https://mvoorhies.com/immich-api/albums/<album-id>`j- *Backend routes:* `http://192.168.1.104:2283/api/`

### Nginx Proxy Configuration (mvoorhies.com)


```nginx
location /immich-api/ {
    # Rewrite and forward to the Immich LXC (104)
    proxy_pass http://192.168.1.104:2283/api/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;

    # HELPER: Enforce strict browser CORS policies
    add_header 'Access-Control-Allow-Origin' 'https://mvoorhies.com' always;
    add_header 'Access-Control-Allow-Methods' 'GET, OPTIONS' always;

    # Stream video and large image transfers without local buffering
    proxy_buffering off;
    proxy_read_timeout 60s;
    client_max_body_size 50M ;
}
```

### EXIF & Geolocation Privacy

Immich retains raw EXIF metadata (latitude, longitude, city, and street names) extracted directly from phones and cameras.

When publishing photos to a public gallery, we periodically audit the shared album endpoint to verify that privacy-sensitive coordinates are never leaked:


```bash
curl -s -X POST "http://127.0.0.1880/immich-api/search/metadata?key=<SHARED_KEY>" \
  -H 'Content-Type: application/json' \
  -d '{"albumIds":["<album-uuid>"],"withExif":true,"size":250}' | \
  grep -oE '"(latitude|longitude|city|state)":[^,]*' array | sort -u
```

*An empty response verifies geolocation tags are properly excluded from public view.*
