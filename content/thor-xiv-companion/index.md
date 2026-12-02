---
title: "Thor XIV Companion"
description: "A LAN-only second-screen companion for Final Fantasy XIV on the AYN Thor with a touch hotbar, live map and chat."
date: "2026-12-01 06:24"
slug: "thor-xiv-companion"
category: "companion"
tags:
  - final fantasy
  - map
  - hud
  - touch controls
  - chat
generated: "ai"
media: []
source: "https://www.reddit.com/r/AynThor/comments/1y9ui0h/i_built_a_secondscreen_companion_for_ffxiv_on_the/"
project_page: "https://github.com/PhyroPhyro/thor-xiv-companion"
---

## Description

Thor XIV Companion is a second-screen companion for Final Fantasy XIV on the AYN Thor (or any phone, tablet or browser). It is fed by the game running on your PC over your LAN and provides a touch hotbar with real cooldowns, a live zone map with in-game points of interest, and chat.

It is built in three pieces:

- A Dalamud plugin on the PC that serves a small web app over the LAN and exposes a JSON/WebSocket API.
- A PWA with the hotbar, map and chat that runs in any browser on the same network.
- An Android app that opens the PWA on the Thor's lower display and keeps its hands off the game's input.

Everything stays on your own network. The plugin listens on TCP 11436 and advertises over mDNS so the app can find it. No accounts, no cloud, no port forwarding. The only outside requests are map images and icons from the XIVAPI CDN, and they are cached.

It does not automate anything. A tap sends one /command, one sequence of lines with a delay, or one skill through ActionManager.UseAction. Nothing watches the game and decides what to press for you.

## Setup guide

Download the latest release from the [Releases page](https://github.com/PhyroPhyro/thor-xiv-companion/releases/latest), which contains the plugin zip and the APK.

**Bridge plugin on the PC**

- Download `ThorXivBridge-<version>.zip` and extract it to a fixed folder, e.g. `C:\Tools\ThorXivBridge`.
- In game: `/xlsettings` → **Experimental** → *Dev Plugin Locations* → add `C:\Tools\ThorXivBridge\ThorXivBridge.dll` → save.
- `/xlplugins` → **Dev Tools** → enable **Thor XIV Companion Bridge**.
- `/thorxiv` in chat prints the bridge URL (`http://<PC-IP>:11436/`) and the number of connected clients.
- Allow inbound **TCP 11436** (and **UDP 5353** for mDNS discovery) in the Windows firewall — **private networks only**.

**Companion on the second screen**

- **APK (recommended on Thor)**: install `thorxiv-companion-<version>.apk` (allow unknown apps). It auto-discovers the bridge (mDNS + subnet scan), lands on the lower display under Cocoon OS, and never takes input focus from the game. No PC? It falls back to demo mode.
- **Browser**: open `http://<PC-IP>:11436/` on the second screen. Nothing else to install.

## Features

- **Hotbar** — per-job touch hotbar with grid presets (2×2 / 3×3 / 4×4), three slot kinds (`command`, `sequence`, `Skill` from your class catalog), drag & drop editing, long-press tooltips and JSON import/export. Each job keeps its own bar and switches automatically when you change class.
- **Real cooldowns** — skill buttons read live recast from `ActionManager`; a charging button shows the remaining seconds instead of firing.
- **Live map** — the current zone with the player pin on the game's exact coordinate system, zoom/pan and camera modes. POIs (aetheryte, aethernet, shops, quest markers, gates) come from the game's own `MapMarker` data via the plugin, so they appear as soon as the zone loads.
- **Chat** — colored channel log plus a send bar (Say / Party / LS1) using the same human-tap executor.
- **Split view** — map on the left, hotbar on the right, persisted between sessions.
- **Three languages** — English, Español and Português (Brasil) in Settings; defaults to your device language.
- **Demo mode** — full UI with simulated data, no game required.

## Requirements

- **PC**: Windows with XIVLauncher + Dalamud (API 15), FFXIV 7.x.
- **Second screen**: any modern browser, or the APK (Android 13+; tested on AYN Thor / Cocoon OS).
- PC and second screen on the **same LAN**.
- Optional internet on the device for map images (cached after first visit).
