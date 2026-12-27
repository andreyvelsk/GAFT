---
title: "Slay the Spire 2 — Dual Screen"
description: "Play Slay the Spire 2 on the AYN Thor's two screens, with the run map and card piles on the lower touchscreen."
date: "2026-12-27 05:38"
slug: "slay-the-spire-2-dual-screen"
category: "game"
tags:
  - slay the spire
  - map
  - touch controls
  - steam
  - port
generated: "ai"
media:
  - type: "image"
    url: "https://raw.githubusercontent.com/ilhamagustiawan/sts2-dualscreen/main/docs/images/thor.webp"
  - type: "image"
    url: "https://raw.githubusercontent.com/ilhamagustiawan/sts2-dualscreen/main/docs/images/gameplay-top.webp"
  - type: "image"
    url: "https://raw.githubusercontent.com/ilhamagustiawan/sts2-dualscreen/main/docs/images/gameplay-map.webp"
source: "https://github.com/ilhamagustiawan/sts2-dualscreen"
project_page: "https://github.com/ilhamagustiawan/sts2-dualscreen"
---

## Description

Slay the Spire 2 — Dual Screen plays Slay the Spire 2 on Android across both screens of a dual-screen handheld such as the AYN Thor. The game runs on the top screen; the run map and your card piles live on the lower touchscreen. You need your own copy of Slay the Spire 2 on Steam: the app downloads it from your account and ships none of the game's files.

## Features

**Lower screen**

- Card tabs along the bottom: Draw Pile, Discard Pile, Exhausted Cards and Deck, each with a live card count. Map sits in the top-left corner.
- Map: a live copy of the run's map, always shown. Scroll it 1:1 with flings (two fingers scroll anywhere), read room tips, and draw on it with the game's pen and eraser. Drawings are shared with the top map and saved with the run. Travel stays on the top screen.
- Piles and deck: the game's own card views, updated as cards move. Tap a card for its detail: full size, tips, upgrade view, arrows to the next. A fight opens on the draw pile; after it, the screen returns to the map.
- Looks like the game: its icons, font, names and animations.
- Touch only: the controller always drives the top screen, which stays the stock game.

**Launcher and Steam**

- Steam sign-in by QR code or password + Steam Guard.
- Download from your library: the public beta branch by default, or Stable. Downloads resume, and updates fetch only the files that changed.
- Steam Cloud saves: synced before and after you play, with a prompt when both sides changed.
- Local multiplayer: host, or join by IP address, over the same network. Player ID, player limit and mod list are in Settings.

**Performance**

- Light lower screen: it redraws only what changed, on its own thread, spread across frames, and hidden tabs pause.
- Fewer combat stutters: combat code compiled while loading, effects pre-warmed per room and reused within it, assets preloaded, and compiled shaders kept between sessions.
- CoreCLR 11 runs the game by default on v0.114.0 and v0.115.0; other versions use Mono 9, which you can also pick in Settings.
- Native code (Mono only). The launcher compiles the game on your handheld before you play. A full build takes about half a minute on the Thor. Later launches reuse the compiled files. You can turn compilation off in Settings.

## Setup guide

1. Install the APK from the [latest release](https://github.com/ilhamagustiawan/sts2-dualscreen/releases/latest).
2. Open **STS2 Dual Screen**, **Sign in to Steam**, then **Download game**.
3. **Play**. The first launch takes longer: the app prepares the game and its shaders first.

## Requirements

- Your own copy of Slay the Spire 2 on Steam (the app ships none of the game's files).
- An Android dual-screen handheld such as the AYN Thor.
- A network connection for local multiplayer (host or join by IP address over the same network).
