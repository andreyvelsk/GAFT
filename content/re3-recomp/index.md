---
title: "re3-recomp"
description: "A native Android recompilation of the PC Resident Evil 3 (GOG) with a live dual-screen tracker for the AYN Thor."
date: "2026-12-07 06:59"
slug: "re3-recomp"
category: "game"
tags:
  - resident evil
  - survival horror
  - port
  - map
  - touch controls
generated: "ai"
media:
  - type: "image"
    url: "/content/re3-recomp/preview.webp"
  - type: "image"
    url: "/content/re3-recomp/screenshot-2.webp"
  - type: "image"
    url: "/content/re3-recomp/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1yejpb3/i_made_a_native_android_port_of_resident_evil_3/"
project_page: "https://github.com/RetroWave64/re3-recomp"
---

## Description

re3-recomp is a static recompilation of the 1999 PC Resident Evil 3 (GOG release) to native ARM64 code, running as an Android app for the AYN Thor with a live tracker on the bottom screen. The game runs natively at 30 fps on the Thor's top screen, with its movies and sound. The repository contains tools and runtime code only — it never contains game code or data; everything is generated from the user's own game files. You need your own copy of the game: the GOG release is supported, the Steam release is not (its exe is DRM-wrapped).

## Setup guide

- Download the latest release APK ("RE3 (builds on device)") from the releases page.
- Install it on an arm64 Android 11+ device (made for the AYN Thor).
- Copy your GOG Resident Evil 3 folder (the one with ResidentEvil3.exe and Rofs1-15.dat) to the device, for example to Download/RE3.
- Open the app and choose that folder. The app checks the exe is the GOG build this APK was made from, copies the game (and RE3_MERCE.exe, for The Mercenaries) into its own folder and builds the tracker's maps.
- The app recompiles your own ResidentEvil3.exe and RE3_MERCE.exe on the device, once: about 2.5 minutes each on the Thor. Leave about 2 GB free for setup; afterwards the app takes about 850 MB.
- The copy in Download can be deleted afterwards.
- Soft reset: hold Select + Start for 2 s.

## Features

- The game recompiled to native ARM64 code, running full screen on the Thor's top screen (stretched to 16:9 by default; 4:3 and zoom are options), with its movies and sound.
- A tracker on the bottom screen that reads the game as it runs: the map of the current area, with the room you're in, the rooms you've explored and Jill's position; drag, pinch to zoom, double-tap for a full-screen map; buildings with more than one floor (the police station) show the floor you're on.
- Doors drawn like the game's own map: yellow if they open, red if locked.
- The items still left in each room.
- Jill's condition (Fine, Caution, Danger, Poison, Virus) with the game's heartbeat.
- The equipped weapon with its loaded and spare ammo.
- An explored map kept per save, brought back when you load that save.
- An Items page on the bottom screen: tap a weapon to equip it or a healing item to use it; drag one item onto another to combine them (reload a weapon, merge ammo, mix herbs, load enhanced rounds, swap grenade launcher rounds); make rounds by dragging the reloading tool onto gunpowder; move or swap items; a Sort button; long-press a slot to see the item's name.
- The Mercenaries (Operation Mad Jackal) too, with the same tracker.
- A start screen: Resident Evil 3 or The Mercenaries, and the picture size: 640x480 (the default) or 1024x768.
- Setup on the device from your own GOG folder: no PC tools needed.

## Known issues

- Not yet played through to the end: fire and explosion scenes, the item box, some later movies (ins01-09, endings) and a long session with many saves need more testing.
- Items page: the "Mines out" message and the guard during cutscenes are untested.
- The Mercenaries: one run played (title, a stage, the result screen); the tracker's Items page actions in it are untested.
- Only the GOG release, and only arm64 Android 11 or newer; laid out for the AYN Thor's two screens and tested only on it. On a phone with one screen the game should run without the tracker, but that is untested.
