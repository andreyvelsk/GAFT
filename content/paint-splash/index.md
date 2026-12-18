---
title: "Paint Splash"
description: "A native Android port of Paper Mario: Color Splash (Wii U) for the AYN Thor, with the GamePad screen on the bottom display."
date: "2026-12-18 12:00"
slug: "paint-splash"
category: "game"
project_page: "https://github.com/SomeComputerGuy/paintsplash"
media:
  - type: "image"
    url: "/content/paint-splash/preview.webp"
  - type: "image"
    url: "/content/paint-splash/battle.webp"
  - type: "image"
    url: "/content/paint-splash/title.webp"
  - type: "image"
    url: "/content/paint-splash/map.webp"
  - type: "image"
    url: "/content/paint-splash/cards.webp"
  - type: "image"
    url: "/content/paint-splash/settings.webp"
  - type: "image"
    url: "/content/paint-splash/compile.webp"
tags:
  - paper mario
  - rpg
  - wii u
  - recomp
---

## Description

Paint Splash is an open-source (MPL-2.0) native Android port of Paper Mario: Color Splash (Wii U), made by static recompilation: the game's PowerPC code is recompiled to native ARM code, the Wii U system libraries it uses are reimplemented, and its graphics run on Vulkan. **Version 0.0.1 is the initial beta release:** the game is playable on the AYN Thor, but bugs are expected and some features are missing. Back up your game save before updating.

- **Dual screen:** the TV picture on the top screen, the GamePad picture with touch on the bottom screen.
- **On-device compile:** the game code is compiled on the device at first setup.
- **GPU drivers:** the Qualcomm system driver, the bundled Turnip driver, or your own Turnip driver package.
- **Frame generation:** LSFG frame generation (about 60 fps) with the Lossless.dll from your own copy of Lossless Scaling.
- **Resolution scaling** per screen.
- **Backup and restore** of your game save.

## Requirements

- Your own decrypted copy of the game, as a `.wua` archive or a game folder. The app contains no game files; setup checks the game's executable and refuses unknown versions.

## Setup guide

1. Download the APK from the [releases page](https://github.com/SomeComputerGuy/paintsplash/releases) and install it.
2. Open the app and pick your `.wua` archive or game folder.
3. Wait while the app compiles the game code; this runs once at first setup.
4. For frame generation, use **Select Lossless.dll** in the app's options.

## Recommended settings

In the menu under Graphics:

- Rendering resolution: top screen 1080p, bottom screen Automatic
- Upscaling: Sharp
- Dynamic resolution: Off
- Display resolution: Full
- Frame rate: 60 fps, built-in or Lossless
- With Lossless, under Frame generation: Mode Performance, Motion detail 75%

## Known issues

- This is a beta: bugs are expected.
- No save states yet.
- The first-setup compile uses a lot of memory: Android may close other apps meanwhile, and resuming a cancelled compile can fail (remove the game files and set up again).
- Only the USA release is verified; the European and Japanese releases are not tested yet.
