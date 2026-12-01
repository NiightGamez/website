---
title: "NullPoint: Decentralized P2P Mesh Architecture"
date: "2026-12-01"
category: "Systems & Cryptography"
tags: ["nullpoint", "rust", "tauri", "tor", "iroh", "ed25519", "argon2id", "p2p"]
summary: "Zero-server P2P communication client built with Tauri v2, Rust, Argon2id + ChaCha20-Poly1305 encrypted vauls, embedded Arti Tor v3 hidden services, and iroh QUIC Decks."
---

## 1. Overview & Architecture

NullPoint is a zero-server, metadata-resistant peer-to-peer (P2P) communication client built with *Tauri v2*, *Rust*, and *React*. Instead of relying on central cloud accounts or always-on corporate servers, every client acts as a soviereign node with local cryptographic identity, background system tray persistence, and dual-transport networking:
 
* *Tor v3 Hidden Services (arti-client):** Provides IP-private 1:1 Direct Messages, deterministic .onion node addressing, and *Ghost Decks* routed over embedded Arti circuits.
* **QUIC P2P (iroh):** Powers *Live Decks* (multi-channel rooms) with EndpointId addressing and relay/direct address hints over QUIC for low-latency group sessions.


## 2. Current Features & Recent Milestones

* *Encrypted Local Vault (vault.db):** Stores Ed25519 identity keys, contacts, and data encrypted at rest using *Argon2id* key derivation and *ChaCha20-Poly1305* via bundled rusqlite.
* *3-Tier Recovery & OS Keyring:** Supports portable .npkey backups, password-manager-friendly sign-in/export, 12-word BIP39 recovery phrases, and opt-in OS keyring auto-unlock.
* **Deterministic .onion Identity & Arti Stream Handling:** Derives hidden service keys deterministically from the 32-byte Ed25519 master seed with 0700 state/cache permissions, keeps RunningOnionService alive in a long-lived task, and accepts inbound streams via tor_cell::relaycell::msg::Connected.
* **Live Decks (iroh) & Ghost Decks (Tor v3):** Supports hosting and joining multi-channel Decks over iroh QUIC, Tor v3 .onion circuits, and EndpointAddr relay/address hints for Live Deck connections.
* **Moderation & Deck Management:** Envorces host-side and client-side *Kick* and *Ban* actions (disabling input and rejecting banned keys) alongside *Edit Deck* (name/MOTD/channels) and *Delete Deck* / *Leave Deck* workflows.
* **Background Tray, Autostart & Dynamic Versioning:** Runs persistently in the system tray on close (--minimized and autostart support) and displays the live build version dynamically from Cargo.toml / tauri.conf.json.
* **Linux Packaging:** Builds .AppImage and .deb packages for GitHub Releases alongside aur/nullpoint-bin packaging for Arch Linux.

## 3. Planned Roadmap & Upcoming Work

* **Offline Delivery | Blind Deck Mailbox:** Queue unsent packets in a local outbox retry worker and add an encrypted blind mailbox drop-box fallback on joined Decks when peers are offline.
* **Ephemeral ECDH + 6-Digit SAS Device Linking:** Pair new devices via a short-lived Xc25519 QR handshake and matching 6-digit Short Authentication String (SAS) without putting private keys in QR codes.
* **Custom Brand Mark & Full Icon Set:** Integrate a dedicated NullPoint icon set (1024x1024 master source through Tauri bundle & tray icons) across desktop and mobile targets.
* **E2EE Voice, Video & Screen Sharing:** Add low-latency peer-to-peer audio, video, and screen sharing over QUIC channels.
* **Android Companion Support:** Adapt the Rust/Tauri mobile target with Android foreground service persistence for background node operation.
