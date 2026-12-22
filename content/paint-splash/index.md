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

Paint Splash is an open-source (MPL-2.0) native Android port of Paper Mario: Color Splash (Wii U), made by static recompilation: the game's PowerPC code is recompiled to native ARM code, the Wii U system libraries it uses are reimplemented, and its graphics run on Vulkan. **Version 0.2.0 is the current beta release:** the game is playable on the AYN Thor, but bugs are expected and some features are missing. Back up your game save before updating.

- **Dual screen:** the TV picture on the top screen, the GamePad picture with touch on the bottom screen.
- **On-device compile:** the game code is compiled on the device at first setup.
- **GPU drivers:** the Qualcomm system driver, the bundled Turnip driver, or your own Turnip driver package.
- **Frame generation:** LSFG frame generation (about 60 fps) with the Lossless.dll from your own copy of Lossless Scaling.
- **Resolution scaling** per screen.
- **Save states** and **backup and restore** of your game save and settings.
- **In-app menu** that pauses the game, styled with art built from your game files, with controller navigation.
- **Profiles:** an AYN Thor profile sets the recommended graphics, frame rate and display settings in one step (the default on an AYN Thor).

## Requirements

- Your own decrypted copy of the game (USA, Europe or Japan), as a `.wua` archive. The app contains no game files; setup checks the game's executable and refuses unknown versions.

## Setup guide

1. Download the APK from the [releases page](https://github.com/SomeComputerGuy/paintsplash/releases) and install it.
2. Open the app and pick your `.wua` archive, or the folder it is in.
3. Wait while the app compiles the game code; this runs once at first setup.
4. For frame generation, use **Select Lossless.dll** in the app's options.

## Recommended settings

On an AYN Thor, choose the **AYN Thor** profile in the menu under Graphics (it is the default). It sets:

- Rendering resolution: top screen 1080p, bottom screen Automatic
- Upscaling: Sharp, Dynamic resolution: Off, Display resolution: Full
- Picture quality options on
- Frame rate: 60 fps, built-in
- GamePad picture on the second screen

For Lossless frame generation instead, set Frame rate to Lossless and, under Frame generation, Mode Performance, Motion detail 75%.

## Known issues

- This is a beta: bugs are expected.
- Save states may have issues: after loading one, some textures can look wrong.
- The menu can be opened while the game is saving; quitting then may damage the save. Wait for the game to finish saving before you quit.
- The Extend bottom-screen shape is an early version: only preliminary progress has been made.
