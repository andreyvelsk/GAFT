---
title: "AtmaRecomp"
description: "A native ARM64 recompilation of Final Fantasy VI for Android with a dual-screen companion and Atma Weapon mod launcher."
date: "2026-12-05 06:27"
slug: "atmarecomp"
category: "game"
tags:
  - final fantasy
  - jrpg
  - recomp
  - android
  - dual screen
generated: "ai"
media: []
source: "https://www.reddit.com/r/AynThor/comments/1ydahmt/final_fantasy_6_recomp_atmarecomp/"
project_page: "https://github.com/GeigeeTech/AtmaRecomp"
---

## Description

AtmaRecomp is an open-source project that brings the 2015 Steam version of Final Fantasy VI to Android through native ARM64 static recompilation, without requiring emulation or Wine. The game runs natively: the Windows libraries it calls (SDL2, OpenGL 1.x, XAudio2, the VS2013 C/C++ runtime, Steam) are answered by native Android code. It includes an Atma Weapon-style mod launcher, graphical enhancements, quality-of-life improvements, and a dedicated dual-screen companion. The repository contains no game code or data — you need your own copy of FINAL FANTASY VI (the 2015 Steam release, app 382900).

## Setup guide

- Install the APK on an arm64 Android device (Android 10 or later).
- Copy your whole Steam `Final Fantasy 6` folder to the device, including `FF6.exe`, `main.obb`, `msvcp120.dll`, `ftgl.dll`, and the loose `obb/font/` files.
- The first launch walks you through setup in three steps: choose the game folder, pick one of Atma Weapon's presets (or customize mods), and review what Play will do.
- Press **Play**. It downloads the mods you chose that are not on the device yet, then builds the game. The first build takes several minutes depending on the device; later launches take a few seconds.
- While playing, swipe in from the left or right edge of the screen (or press L3) to open the settings panel, where battle speed, random battles, autosave, volume, touch controls, the second-screen companion and controller bindings can be changed.
- Download and install the latest release from the [releases page](https://github.com/GeigeeTech/AtmaRecomp/releases/latest).

## Features

- Native Android support: no emulation, no Wine.
- 16:9 widescreen on the field and world map; battles and menus keep the game's 3:2.
- Adjustable battle speed (1×–4×) via R3 or the second screen.
- Adjustable random encounter rates (None, Half, Normal or Double).
- Enhanced auto-battle functionality that stays on from battle to battle and plays battles at 4×.
- Save states, an autosave every minute of play, and the game's own save files kept in `userdata/`.
- Customizable graphics, sprites, textures, and UI.
- Integrated Atma Weapon multimod launcher with presets, mod groups, music arrangements for the game's 75 songs, and ROM/executable patches.
- Touchscreen and physical controller support, with remappable controller buttons.
- Dedicated dual-screen experience with live party information, character stats, and quick actions.

## Known issues

- Only the current Steam `FF6.exe` (SHA-1 `235bc6bf...`) is supported.
- Device testing has covered one dual-screen Android handheld.
- Widescreen has been checked on town and dungeon maps; the world map, map edges and sprites at the sides are still being checked.
- The companion map shows your explored route; floor plans are pending.
- Achievements are not available.
