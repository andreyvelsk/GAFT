---
title: "Torchlight Rekindled"
description: "A native Android port of Torchlight that follows the Xbox 360 release, with a second-screen minimap companion and mod support."
date: "2026-12-17 09:23"
slug: "torchlight-rekindled"
category: "game"
tags:
  - action rpg
  - android
  - port
  - xbox 360
  - map
generated: "ai"
media:
  - type: "image"
    url: "/content/torchlight-rekindled/preview.webp"
source: "https://www.reddit.com/r/AynThor/comments/1ymgzoe/torchlight_running_natively_on_android_with_the/"
project_page: "https://github.com/GreenSwampDweller/torchlight-rekindled"
---

## Description

Torchlight Rekindled is an engine that runs Torchlight (Runic Games, 2009) on a homebrew-enabled Nintendo Switch or Switch 2, Android and desktop. Its game logic follows Runic's own Xbox 360 port of the game (Xbox Live Arcade, 2011), and it draws with OGRE 14 and ParticleUniverse. No game data is included: you need your own copy of the full game, from any purchased PC release (Steam, GOG, Epic, retail) or the Xbox 360 release, which the engine reads at runtime. This is a fan project, not affiliated with or endorsed by Runic Games or the owners of the Torchlight trademark.

## Features

- Runs Torchlight natively on Android (arm64, Android 12 or newer), Nintendo Switch, Nintendo Switch 2, iOS, Windows and Linux.
- Game logic follows the Xbox 360 port, including the console's own HUD, menus and fonts when the Xbox 360 archive is used.
- Second-screen support: on a two-screen Android handheld, the minimap is shown on the second display (configurable with `second_screen` in `config.txt`).
- PC Torchlight mods are supported: drop a mod's folder into `mods/` and enable it on the Mods page before the main menu.
- The Android launcher shows sliders for the resolution (25% to 100% of the screen) and the frame limit before each start.
- Built-in Free Camera and FPS Overlay mods, created on first start.
- Three ways to play: the Xbox 360 `pak.zip`, a PC `Pak.zip` on its own, or a hybrid PC `Pak.zip` with the Xbox 360 interface extracted from the console archive.

## Requirements

- Your own legally obtained copy of Torchlight: any purchased PC release (Steam, GOG, Epic, retail) or the Xbox 360 release.
- `pak.zip` (or `Pak.zip`), the game archive from your copy of the game.
- `music/`, the music folder from your game install (the game runs without it, silently).
- Android: an arm64 device running Android 12 (API 31) or newer.
- No game data is distributed with the project.

## Setup guide

- Download and install the latest release from the repository's releases page.
- On Android, install the APK. On first start it asks for All files access, then for a folder chosen through the system's folder picker.
- Put `pak.zip`, `music/`, and optionally `console_ui/` and `mods/` in that folder.
- The launcher remembers the folder and checks it on every start. If `pak.zip` is missing it asks again, and if `music/` is missing it offers to play without music.
- Before each start, set the resolution slider (25% to 100% of the screen) and the frame limit, and toggle the Mod menu switch if you want the Mods page.
- On the Nintendo Switch, unpack the release's Switch zip to the root of the SD card (`sdmc:/switch/torchlight/`) and start it from the Homebrew Menu (hbmenu).
- On Windows and Linux, put `pak.zip`, `music/`, and optionally `console_ui/` and `mods/` beside the program and run it from that folder.
