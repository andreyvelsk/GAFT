---
title: "Super Smash Bros. Brawl"
description: "Super Smash Bros. Brawl statically recompiled to run natively on the AYN Thor, with a live match HUD companion on the bottom screen."
date: "2026-12-05 06:27"
slug: "super-smash-bros-brawl"
category: "game"
tags:
  - fighting
  - recomp
  - dual screen
  - hud
  - mod
generated: "ai"
media: []
source: "https://www.reddit.com/r/AynThor/comments/1yd7ywi/smash_brothers_brawlrecompiled_for_the_thor/"
project_page: "https://github.com/RenaeTheRaven/BrawlRecompiled-Android"
---

## Description

An unofficial Android build of JosiahG's Brawl Recompiled: **Super Smash Bros. Brawl** (Wii, 2008) statically recompiled to native ARM64 code with WiiCompiled, so it runs without an emulator. This fork adds the Android app and its features, and is made for Android handhelds (tested on the AYN Thor) and phones with a controller. No game data or game code is included — you build the game from your own copy (USA, RSBE01).

## Setup guide

Download the latest **BrawlRecompiled-builder.apk** from the [Releases page](https://github.com/RenaeTheRaven/BrawlRecompiled-Android/releases/latest) and install it. The builder APK holds only the build tools (a translator, clang and lld, and the game-independent runtime) and contains no game code, so it can be shared.

- Install the APK and open it. If an APK from the PC builder is installed, uninstall it first (they are signed with different keys); copy out `Android/data/local.brawlrecompiled` first to keep your saves.
- Tap **Import Disc Image (.wbfs / .iso)…** and pick your disc (for a split `.wbfs`, select both files), or **Import from Extracted Game Data Folder…** / **Import Game Data Zip…** for a Dolphin extract. The app reads the disc and checks the game.
- Tap **Build the Game**. The app links the game's modules, translates its code, compiles about 600 files and links the game: about 40 to 50 minutes on the AYN Thor. Keep it charging. You can use other apps meanwhile, and a build that gets stopped carries on where it left off.
- When it says the game is built, tap **Play**.

**Mods (REX, Project+ and more):** copy a build's Wii SD folder (for REX, `rex_`) into `Android/data/local.brawlrecompiled/files/SD`, then choose it in **Settings > Mods** (Auto picks the first build found). Mods need no rebuild.

## Features

- Runs natively on arm64 Android 11+ with Vulkan; any controller works as a GameCube controller
- Dual-screen handhelds (AYN Thor): a companion on the bottom screen with a live match HUD (damage, stocks, the match clock, CPU labels) and every fighter's special moves and the controls; touching it never takes the controller away from the game. With a BrawlEx mod such as REX, the mod's added fighters show up by name in the HUD and in the Moves list
- External screens (USB-C, docks): the game starts on the external screen, with no companion; unplugged, it comes back to the device without restarting
- Mods: Settings > Mods picks Auto, Vanilla Brawl or one SD card build (REX, Project+, Project+Ex, Brawl Minus, Legacy XP)
- Single-screen devices (AYN Odin, Retroid Pocket, phones) just run the game
- Touch controls for phones and tablets: an on-screen GameCube controller (analog stick, A, B, X, Y, L, R, Z, a C-stick and Start). It shows while no controller is connected and hides when one is (Settings > Controls: Auto, On or Off, and its opacity)
- Speed work for handhelds: graphics commands are decoded on their own thread, the hot threads stay off the slow CPU cores, big stage display lists are cached, and REX's patched fighter module runs natively instead of interpreted. On the AYN Thor a 4-fighter REX match on Kalos League holds 60 fps
- Renders at the screen's resolution by default, up to 1080p (a 4-fighter REX match on Kalos League holds 60 fps at 1080p on the AYN Thor). Faster devices can pick Match screen (full) or a fixed scale up to 4x in Settings > Display

## Requirements

- An arm64 device with Android 11+ and Vulkan, and plenty of RAM: the translator alone uses about 6 GB (tested on a 16 GB AYN Thor; 8 GB devices may not make it)
- About 12 GB free during the build (8 for the game files, 3 to 4 for the build). About 0.5 GB of the build is kept afterwards so that app updates take seconds
- Your own **USA Super Smash Bros. Brawl (RSBE01)** as a `.wbfs` (split: the `.wbfs` and its `.wbf1`), a plain `.iso`, or the folder Dolphin's *Extract Entire Disc* makes (or a zip of it). Convert `.rvz`/`.wia`/`.ciso` to `.iso` in Dolphin first
