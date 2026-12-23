---
title: "ISAT-android"
description: "In Stars and Time running natively on the AYN Thor's top screen, with a spoiler-safe companion on the bottom: battles by touch, a map with fog of war, party, pocket and the dialogue so far."
date: "2026-12-23 18:00"
slug: "isat-android"
category: "game"
project_page: "https://github.com/jvdwijk/ISAT-android"
media:
  - type: "image"
    url: "/content/isat-android/preview.webp"
  - type: "image"
    url: "/content/isat-android/map.webp"
  - type: "image"
    url: "/content/isat-android/party.webp"
  - type: "image"
    url: "/content/isat-android/pocket.webp"
tags:
  - rpg maker
  - rpg
  - touch controls
  - map
  - achievements
---

## Description

ISAT-android runs In Stars and Time natively inside the app on the top screen: no PC, no streaming, no Wine. The bottom screen adds what the game doesn't show you, and only ever shows what your save has already seen, so it won't spoil anything.

Heads up:
- Built for and tested on the AYN Thor. Other dual-screen devices are untested.
- You need your own copy of In Stars and Time. No game files are included. Fan-made, not affiliated with insertdisc5.
- Steam sign-in is optional and uses JavaSteam (an unofficial open-source Steam library).
- Open source (MIT). Built with the help of AI; see the README.

## Features

- **Top screen: the game.**
  - Touch: tap menus, the title, the save list, answers, options and gear. Tap a foe to target it.
  - Fast forward on R2 (×1.5 to ×4), auto text, rumble, and a dialogue backlog on SELECT.
  - Side bars with a drifting night sky or a blurred copy of the picture, with a clock and battery.
  - A 60 fps cap keeps the Thor cool and quiet on its 120 Hz screen.
  - Optional mods, such as the 16:9 widescreen mod. Your game folder is never changed.
  - All extras are switched on or off in the game's own OPTIONS menu, under Thor.
- **Bottom screen: the companion.**
  - Battles: turn order, how much each hand sign hurts each foe, skill hints, and commands by touch.
  - Map with fog of war per room, save points and people to talk to. Pinch to zoom.
  - Party: stats and gear, with a preview before you equip.
  - Pocket: everything you carry, in the game's own categories. Use items on a party member with one tap.
  - The dialogue so far during story scenes, and a quiet screen when the top needs your eyes.
- **Steam (optional).** Sign in with a QR code (your password never touches the app). Achievements go to your own Steam account, saves sync with Steam Cloud, and Steam shows you as playing.
- **Updates itself.** New versions show up on the start screen; one tap installs them.
- **Save backup** on the device.

## Requirements

- An AYN Thor (Android 11 or newer)
- Your own copy of In Stars and Time (Steam, version 1.0.6.3)
- Root is optional, only to copy the game out of GameNative

## Setup guide

1. Download `ISAT-android-v….apk` from the [latest release](https://github.com/jvdwijk/ISAT-android/releases/latest) on the Thor.
2. Open it and allow your browser or file manager to install apps when Android asks.
3. Give the app All files access, then copy the game's `www` folder to `Internal storage/InStarsAndTime/www` (or let the app copy it out of GameNative with root).
4. Press PLAY.

Troubleshooting is in the [README](https://github.com/jvdwijk/ISAT-android#readme).

## Tips

- Recommended: the [16:9 Widescreen mod](https://www.nexusmods.com/instarsandtime/mods/19) by Sobek061 fills the Thor's top screen. Download its zip, then MODS → + ADD ZIP → TURN ON in the app. Setup steps are in the [README](https://github.com/jvdwijk/ISAT-android#mods).
- Controls: A confirms, B cancels, START opens the menu, R2 toggles fast forward, SELECT opens the dialogue backlog.
- Turn extras on or off under OPTIONS → Thor in the game.
