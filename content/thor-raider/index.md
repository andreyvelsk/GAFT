---
title: "Thor Raider"
description: "Native dual-screen port of Tomb Raider I-III Remastered for the AYN Thor, with a live companion on the bottom screen."
date: "2026-12-04 06:29"
slug: "thor-raider"
category: "game"
tags:
  - tomb raider
  - port
  - dual screen
  - map
  - steam
generated: "ai"
media:
  - type: "image"
    url: "/content/thor-raider/preview.webp"
  - type: "image"
    url: "/content/thor-raider/screenshot-2.webp"
  - type: "image"
    url: "/content/thor-raider/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1ybrviq/thor_raider_v011_out_now/"
project_page: "https://github.com/NiceKaleido/Thor-Raider-1-3"
---

## Description

Thor Raider is a native Android port of Tomb Raider I-III Remastered built specifically for the AYN Thor. The game runs on the top screen and turns the bottom screen into a live companion, giving you status, inventory, map, saves and stats without leaving the action.

The game's x86-64 binaries are translated to ARM64 on the device once and then cached, so later launches are nearly instant. The lower-screen features read game memory at addresses specific to the supported Steam build. The APK contains no game files and no code derived from the game - all game data, fonts, textures and models are read from your own installation at runtime.

## Setup guide

- Download and install the latest release APK on your AYN Thor.
- Open Thor Raider. On the bottom screen, open Options and set the game folder (the folder containing tomb123.exe, or an empty folder to download into). Allow file access when asked.
- To get the game files: sign in under Steam (scan the QR code with the Steam app or enter your account name, password and Steam Guard code) and press Download from Steam. Alternatively, copy the game folder from a PC into the chosen folder yourself.
- Press Prepare. The first translation of the game binaries takes about 1.5 minutes on the Thor; later starts load the cached translation in under a second.
- Press Play.

## Features

- Status strip with health, air, TR3 sprint and the equipped weapon with its ammo, plus one-tap medipacks.
- Inventory tab showing the game's own 3D item models; tap an item, then Equip or Use.
- Automap tab with doors, locks, switches, pickups, floors and zoom; doors show red when closed and green when open.
- Saves tab with quick save/load to any slot and a browser of all 32 slots with level, play time and save number.
- Stats tab with level statistics.
- Optional Trophies tab listing your Steam achievements, with optional achievement sync to your Steam account.
- Lower-screen themes for I, II and III that follow the running game.
- Nintendo button layout by default to match the Thor (Xbox and PlayStation layouts optional).
- Frame rate choice: 60, 120 or Unlimited.
- Steam sign-in to download the game, import cloud saves and upload saves to Steam Cloud.

## Requirements

- Device: an AYN Thor (Android 13). The app runs on the top screen and uses the bottom screen as a companion; it also runs without the bottom screen.
- Game: your own copy of Tomb Raider I-III Remastered on Steam (app 2478970), Steam build 25209630. The app translates this build's Windows binaries on the device, and the lower-screen features read memory at addresses specific to it - other builds are untested and will not work with the lower-screen features.
- Storage: about 6.2 GB for the game files plus a few hundred MB for the translation cache.
- Versions from other stores (GOG, Epic, consoles) are not supported.
