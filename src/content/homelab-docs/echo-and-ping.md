---
title: "Echo & Ping (Case File 03:14): Architecture, Dual-Unit Mechanics & Alpha Release"
date: "2026-12-01"
category: "Game Engineering & Design"
tags: ["echo-and-ping", "godot-4", "gdscript", "indie-game", "linux", "windows"]
summary: "Development write-up for Echo & Ping (Case File 03:14): 03:14 AM Protocol Zero premise, symbiotic Echo & Ping mechanics, dual Demo/Public Alpha builds, and platform support."
---

### Overview & Premise (Case File 03:14)

**Echo & Ping** is a solo indie 2.5D/3D diorama puzzle-adventure built in **Godot 4** under **NiightGamez / NiightAP**. Set at **03:14 AM** inside the **Archival Relay Tower** following an unscheduled **Protocol Zero** lockdown and severed elevator tether, the story follows two small maintenance units climbing out of the sub-floor conduits before an automated purge erases the facility's records.

### Symbiotic Dual-Character Gameplay

Gameplay centers on coordinating two distinct units with complementary movement and utility abilities:

* **Echo (Unit E-04) — Physical Courier:** Handles movement, platforming, kinetic dashes (`Shift` / `RT`), and deploying/recycling hard-light relay blocks (`E` / `X` and `F` / `B`) to bridge gaps and reach elevated routes.
* **Ping (Unit P-09) — Diagnostic Drone:** Tethered to Echo's proximity power field with a damaged charging coil, providing remote terminal/security hacking (`Q` / `Y`), forensic sonar pulses (`R` / `LB`) to uncover vents, clues, and sensors, and bond check-ins (`C` / `D-Pad Up`).
* **Forensic Narrative & Black Boxes:** Players piece together the 03:14 AM incident through facility logs and hidden **Black Box** memory fragments while navigating hazards and overridden security sweepers.

### Builds, Platforms & Distribution

* **Engine & Inputs:** Built in Godot 4 with full keyboard/mouse and controller support, procedural audio/3D primitives, local save storage with zero telemetry/ads, and Discord Rich Presence integration.
* **Demo & Public Alpha Packaging:** Exported separate `demo_build` and `public_alpha` packages (through Level 10, including the redesigned compact side-view Level 10 transition, persistent HUD objective, and `Tab` progress overlay) for **Windows** and **Linux / Steam Deck** on itch.io.
* **Web & Legal Hub:** Linked alongside `/echo-and-ping`, `/terms`, and `/privacy` on `mvoorhies.com`.

### Roadmap & Next Steps

* Expand progression and puzzle variety beyond the current Level 10 alpha milestone.
* Refine level pacing, camera transitions, and controller feel based on player feedback.
* Keep source/project files organized cleanly on local hardware while shipping updated `.zip` archives and devlog entries as releases land.
