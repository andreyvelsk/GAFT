---
title: "Xenogears DS"
description: "Xenogears running natively on the AYN Thor, with maps, dialogue choices, battle commands and menus to touch on the bottom screen."
date: "2026-12-31 11:13"
slug: "xenogears-ds"
category: "game"
project_page: "https://github.com/coreyschulz/xenogears-ds"
media:
  - type: "image"
    url: "https://raw.githubusercontent.com/coreyschulz/xenogears-ds/main/docs/screenshots/battle.jpg"
  - type: "image"
    url: "https://raw.githubusercontent.com/coreyschulz/xenogears-ds/main/docs/screenshots/walking.jpg"
  - type: "image"
    url: "https://raw.githubusercontent.com/coreyschulz/xenogears-ds/main/docs/screenshots/world-map.jpg"
  - type: "image"
    url: "https://raw.githubusercontent.com/coreyschulz/xenogears-ds/main/docs/screenshots/talking.jpg"
  - type: "image"
    url: "https://raw.githubusercontent.com/coreyschulz/xenogears-ds/main/docs/screenshots/gear-battle.jpg"
  - type: "image"
    url: "https://raw.githubusercontent.com/coreyschulz/xenogears-ds/main/docs/screenshots/menu.jpg"
tags:
  - ps1
  - jrpg
  - port
  - map
  - touch controls
---

## Description

Xenogears DS plays *Xenogears* (PlayStation, 1998) on two screens. The game runs on the top screen, and the bottom screen is a touch screen of its own, drawn in the game's own look. Nothing is emulated: it is built on [Weltall](https://github.com/Roman215/Weltall) by Roman215, a reimplementation of the game's engine. The project is free and open source, and was made with the help of AI. No game files are included, and it is not affiliated with Square Enix.

## Features

- **Walking about**: a map that fills in as you explore, with people, save points and the ways out, plus the party's HP, gold and play time.
- **Talking**: what has been said, to read again, and the answers to a question, to touch.
- **World map**: the places you know, the party and the ship, with a button to enter the place you stand at.
- **Battle**: every command as a button, the Deathblows you can finish from here, and your items and Ether with what they do.
- **Menus and shops**: the game's own, to touch, while the top screen keeps the picture.
- **Buttons too**: everything also works with the controls, and you can switch between the two at any moment.
- **From Weltall**: high resolution, widescreen, save states, 2x and 4x battle speed and more.

## Requirements

- Android 10 or later with two displays, a 64-bit ARM processor and Vulkan.
- Your own disc images of the USA or Japanese release: BIN with CUE, CHD, IMG, MDF or ISO. One disc is enough to start.
- No BIOS file is needed.

## Setup guide

1. Install the APK from the [latest release](https://github.com/coreyschulz/xenogears-ds/releases/latest).
2. Copy your disc images into a folder on the device or its card, not straight into `Download`, which Android does not let apps open.
3. Start the app and choose that folder. Leave the images there, because the game reads them from it.

## Tips

- In battle, R1 speeds the game up to 2x and 4x, and L1 slows it down again.
- **Options → Display → Second screen** has the settings for the bottom screen.
- Android deletes the saves with the app. Use **Options → Saves → Back up saves** before you remove it.

## Known issues

- On a real AYN Thor (Android 13), only the beginning of the game has been played so far. Nobody has played this port through to the end.
- It has only been tried with the USA discs.
