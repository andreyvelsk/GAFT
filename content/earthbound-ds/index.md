---
title: "Earthbound DS"
description: "A dual-screen EarthBound companion for the AYN Thor that runs the game in widescreen on top and a touch companion below."
date: "2026-12-02 08:36"
slug: "earthbound-ds"
category: "game"
tags:
  - snes
  - rpg
  - map
  - touch controls
  - retro
generated: "ai"
media: []
source: "https://www.reddit.com/r/AynThor/comments/1ya8lxq/earthbound_ds_beta_01_out_now/"
project_page: "https://github.com/dylosama/EarthboundDS"
---

## Description

Earthbound DS is a dual-screen way to play EarthBound (USA) on the AYN Thor: the game runs on the top screen in widescreen, and a touch companion on the bottom screen helps a first-time player find their way without spoiling the story.

No game content is included — you supply your own legally dumped ROM. Names, fonts, sprites, maps and text are read from it at runtime, and every change to the game is a patch applied in memory only. The project is currently in beta (0.1).

## Features

- **Top screen**: widescreen 400x224 (16:9) with a patched map loader, smooth sub-pixel camera scrolling (the original steps 1 or 2 pixels at a time), no one-frame scroll hitch when walking right or down, and a steady 60 fps scaled by the GPU.
- **Bottom screen**: Party (animated sprites, HP/PP, stats, goods, money and the current goal), Goods (items with icons, the game's own descriptions and gear comparisons), Map (an automatically drawn map of everywhere you have been, with your position and mission destinations; Travel teleports the party once Ness knows Teleport), Adventure (spoiler-free main and side missions with "New mission!" pop-ups, optional hints and a photo album), Stats (play time, completion, items found and an enemy compendium) and Settings.
- **Touch everywhere**: an EarthBound-styled touch keyboard for naming, touch battles with rolling HP/PP and big command buttons, every game menu (Goods, Equip, Who?, shops, battle Goods/PSI...) as buttons in the game's own layout, and a title-screen option to resume from the exact moment the app was closed.
- **RetroAchievements**: optional sign-in with a retroachievements.org account to earn the EarthBound set in softcore mode; unlocks pop up at the top right of the top screen.
- **Safe on your device**: an ordinary Android app that needs no root or system changes, uses only vibration and internet (for the optional sign-in) permissions, protects the OLED screens from burn-in, and writes battery saves the way the cartridge does.

## Requirements

- EarthBound (USA) for the SNES, unmodified — the only ROM that works.
- Size: 3,145,728 bytes (3 MB); CRC32 `dc9bb451`; MD5 `a864b2e5c141d2dec1c4cbed75a42a85`; SHA-1 `d67a8ef36ef616bc39306aa1b486e1bd3047815a`.
- A ROM with a 512-byte copier header (3,146,240 bytes) also works; the app skips the header. Both `.sfc` and `.smc` extensions are fine.
- Refused with an explanation: Mother 2 (Japan), European or other copies, and ROM hacks or translations.
- The app checks the ROM before anything is loaded, so a wrong file never touches your saves.

## Setup guide

- Download and install the [latest release](https://github.com/dylosama/EarthboundDS/releases/latest) of Earthbound DS on the AYN Thor.
- To receive updates, add the repository to Obtainium — tap the Obtainium badge or add `https://github.com/dylosama/EarthboundDS` by hand.
- On first start, the app asks for your ROM; choose your legally dumped EarthBound (USA) ROM.
- Optional: sign in under Settings > Achievements with your retroachievements.org account to earn the EarthBound set in softcore mode.
