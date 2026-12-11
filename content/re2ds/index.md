---
title: "Resident Evil 2"
description: "Native Android recompilation of the 1998 PC Resident Evil 2 (GOG) for the AYN Thor, with a bottom-screen tracker."
date: "2026-12-11 08:48"
slug: "re2ds"
category: "game"
tags:
  - resident evil
  - recomp
  - port
  - dual screen
  - touch controls
generated: "ai"
media:
  - type: "image"
    url: "/content/re2ds/preview.webp"
  - type: "image"
    url: "/content/re2ds/screenshot-2.webp"
  - type: "image"
    url: "/content/re2ds/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1yhryuz/native_android_ports_of_resident_evil_2_and_3_pc/"
project_page: "https://github.com/RetroWave64/re2-recomp"
---

## Description

Resident Evil 2 (1998 PC, GOG release) statically recompiled to native ARM64 code and packaged as an Android app for the AYN Thor. The app contains no game code or data: everything is generated on your device from your own GOG files. Leon's and Claire's discs (LeonU.exe and ClaireU.exe) each run full screen on the Thor's top screen, with a tracker on the bottom screen. The project is a sibling of re3-recomp — RE3 runs on RE2's engine, so most of the code carries over. Not affiliated with or endorsed by Capcom.

## Features

- Leon and Claire campaigns, each recompiled to native ARM64 code, running full screen on the Thor's top screen (stretched to 16:9; RE2_ASPECT=4:3 or zoom in re2.env for the others).
- The movies with their pictures (Intel Indeo 5).
- Saving at a typewriter and loading, with the save lists' text.
- A start screen: Leon or Claire, over the police station hall from the game's own art gallery.
- A tracker on the bottom screen, in the same design as RE3's: the game's own floor map, rooms coloured red while an item is still in it and green once empty, your position as a green arrow, doors marked red while locked and yellow once open, the floor and room names, your condition with the status screen's heartbeat, and the weapon in hand with its rounds and spare ammo. Drag and pinch the map; double-tap (or the top-right button) to make it fill the screen.
- TRACKER STATUS: a page laid out like the game's status screen — your face, condition, item grid, EQUIP, USE, COMBINE and SORT. Tap a weapon to equip it or a healing item to use it; drag one item onto another to combine them.
- A mini-map for single-screen devices: the floor map and the room's name in the game's top-left corner while in play; a tap makes it bigger, another smaller again.
- Touch controls (stick, ACTION, RUN, AIM, AIM FIRE, MAP, ITEMS, SKIP) with a layout editor; shown automatically while no controller is connected.
- Quick turn (back + run), which the original never had; can be turned off in OPTIONS.
- Hold Select + Start for 1 s (or press the device's Back key) to pause and return to the menu.
- A frame counter: frames per second, average and longest time between frames, and drawing time per frame.
- Picture options: PICTURE (stretch, 4:3, zoom) and SCALING (sharp, smooth, crt).
- Most of these can be turned off in OPTIONS to play like the original.

## Requirements

- An arm64 Android 11+ device (made for the AYN Thor).
- Your own GOG copy of Resident Evil 2 (PC).
- The game files copied to the device: LeonU.exe, ClaireU.exe and the Common, Pl0, Pl1, Zmovie, Gallery and Saves folders (about 880 MB).

## Setup guide

- Download the latest release APK ("RE2 (builds on device)") from the [releases page](https://github.com/RetroWave64/re2-recomp/releases/latest) and install it on your device.
- Copy these from your GOG Resident Evil 2 folder to the device, for example to Download/RE2: LeonU.exe, ClaireU.exe and the Common, Pl0, Pl1, Zmovie, Gallery and Saves folders (about 880 MB).
- Open the app and choose that folder: it checks the exes are the GOG builds this APK was made from and copies the game into its own folder.
- The app recompiles your own LeonU.exe and ClaireU.exe on the device, once — a few minutes each on the Thor.
- The copy in Download can be deleted afterwards.
