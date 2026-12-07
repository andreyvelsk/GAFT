---
title: "OpenFF3 Enhanced"
description: "An enhanced recompilation of Final Fantasy III (3D remake) with dual-screen support for the AYN Thor."
date: "2026-12-07 06:59"
slug: "openff3-enhanced"
category: "game"
tags:
  - final fantasy
  - jrpg
  - port
  - recomp
  - dual screen
generated: "ai"
media:
  - type: "video"
    url: "https://youtu.be/3Evy4ZH1lAI"
source: "https://www.reddit.com/r/AynThor/comments/1yenj3w/openff3_enhanced_android_release_trailer_a_final/"
project_page: "https://github.com/ausnick2001/OpenFF3-Enhanced"
---

## Description

OpenFF3 Enhanced is an enhanced recompilation of Final Fantasy III (3D remake), built on the foundations of zerratar's OpenFF. The Android release adds dual-screen support designed from the ground up for handhelds like the AYN Thor. It runs from your own copy of the game (Steam or GOG); no game files are included. On a device with two screens the game picks one or two screens by itself, and you can change it in the OpenFF3 Menu > Settings > Second screen. A device with a single screen just shows the game as usual.

## Features

- Dual screen support: battle menus, a minimap or the party status menu on the bottom screen (disable the minimap in the settings if you prefer the party status).
- A row of tappable buttons on the bottom screen: Menu, Save, Reset, Speed, Encounters and the OpenFF3 Menu. Apart from that row there are no touch controls; it is controller first.
- Support for a range of aspect ratios including ultrawide and 4:3.
- HD textures, with a smaller Android version of the pack (about 0.8 GB to download, 1.4 GB on the device) that installs from inside the app.
- Optimised to run well on most Android gaming devices, even with the HD textures installed.
- All of the PC release features: FFX style turn-based battles (optional) with a turn order bar, a fully customisable dungeon minimap, a weakness indicator on damage numbers, battle health bars, a customisable battle menu (size, clear or opaque, compact mode), readable and swappable fonts, encounter rate modifiers, game speed, save anywhere, custom music, Steam save import and more.

## Requirements

- Your own copy of Final Fantasy III (3D remake) from Steam or GOG; copy its folder onto the device.
- A controller or a device with a controller; the game is not fully playable with the touch screen.
- An Android handheld with buttons. Tested on the AYN Thor and RG 406V; other devices are untested and the release is marked experimental.

## Setup guide

- Download the latest OpenFF3-Enhanced android .apk from the [releases page](https://github.com/ausnick2001/OpenFF3-Enhanced/releases/latest) on your device and tap it to install. Android will ask you to allow installs from your browser or file manager the first time, and may warn you the app isn't from the Play Store; choose Install anyway.
- Open the game and allow "All files access" when it asks, then open it again.
- Choose "Yes, find them" and pick your Final Fantasy III folder (the one that holds the files and sound folders), or copy that folder yourself into /sdcard/OpenFF3/FF3.
- The game then offers the HD textures. It closes afterwards to switch them on, so open it again.

The game keeps its settings, saves, logs and mods in /sdcard/OpenFF3/app, and updates are offered on the title screen. To use a Steam save, put the Steam game's SAVE.BIN in the userdata/saves folder and the game converts it the next time it starts.
