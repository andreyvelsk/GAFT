---
title: "Omori Dual Space"
description: "OMORI running natively on the AYN Thor's top screen, with a spoiler-safe companion on the bottom: battles by touch, a map with fog of war, quests, party and pocket."
date: "2026-12-23 12:00"
slug: "omori-dual-space"
category: "game"
project_page: "https://github.com/jvdwijk/Omori-Dual-Space"
media:
  - type: "image"
    url: "/content/omori-dual-space/preview.webp"
  - type: "image"
    url: "/content/omori-dual-space/map.webp"
  - type: "image"
    url: "/content/omori-dual-space/shop.webp"
  - type: "image"
    url: "/content/omori-dual-space/deeds.webp"
tags:
  - rpg
  - android
  - dual screen
  - companion
  - steam
  - touch controls
---

## Description

Omori Dual Space runs OMORI natively inside the app on the top screen: no PC, no streaming, no Wine. The bottom screen adds what the game doesn't show you, and only ever shows what your save has already seen, so it won't spoil anything.

Heads up:
- Built for and tested on the AYN Thor. Other dual-screen devices are untested.
- You need your own copy of OMORI. No game files are included. Fan-made, not affiliated with OMOCAT.
- Steam sign-in is optional and uses JavaSteam (an unofficial open-source Steam library).
- Open source (MIT). Built with the help of AI; see the README.

## Features

- **Top screen: the game.**
  - Selective widescreen: battles, big open maps, the title and save screens fill the screen; big rooms drawn for 4:3 can fill it too (a sharp 3×, a little cut off top and bottom), and small rooms stay 4:3, with sidebars (a blur of the game, a pattern per world, or black) and an optional clock and battery.
  - Sharp pixels: exactly 2× on the Thor, every game pixel a crisp block (or a softer SMOOTH look).
  - Touch: tap menus, dialogue, the title screen and the save list.
  - Camera zoom on L2 (1×, 1.5×, 2×, pixels stay sharp), fast forward on R2, auto text, rumble, 20 save slots, and a dialogue backlog on SELECT.
  - All extras are switched on or off in the game's own OPTIONS menu (EXTRAS tab).
- **Bottom screen: the companion.**
  - Battles by touch: commands, skill / snack / toy lists, targets and follow-ups, with emotion matchups, turn order and the emotion chart.
  - Map with fog of war per room, markers and your current objective.
  - Quests in MARI's style.
  - Party: use snacks and swap gear, with a stat preview.
  - Pocket: everything you carry. At a shop it turns into SHOP and shows how many of each item you already own.
  - FOE FACTS! journal, and a quiet screen during story scenes.
- **Steam (optional).** Download OMORI inside the app after signing in with a QR code (your password never touches the app). Achievements go to your own Steam account.
- **Updates itself.** New versions show up on the start screen; one tap installs them.
- **Save backup** to a folder you pick.

## Requirements

- An AYN Thor (Android 11 or newer)
- Your own copy of OMORI (version 1.0.8)
- Root is optional, only for the advanced setup routes

## Setup guide

1. Download `OmoriDualSpace-v….apk` from the [latest release](https://github.com/jvdwijk/Omori-Dual-Space/releases/latest) on the Thor.
2. Open it and allow your browser or file manager to install apps when Android asks.
3. Sign in to Steam with the QR code, let the app download OMORI, and press PLAY.

Without Steam sign-in: copy the game's `www` folder to `Internal storage/OMORI/www` and open the app. Troubleshooting and the offline route are in the [README](https://github.com/jvdwijk/Omori-Dual-Space#readme).

## Tips

- Controls: A confirms, B or START opens the menu and cancels, L2 zooms the map, R2 toggles fast forward, SELECT opens the dialogue backlog.
- Turn extras on or off under OPTIONS → EXTRAS in the game.
