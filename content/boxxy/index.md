---
title: "Boxxy"
description: "An original Xbox emulator for Android with dual-screen support for the AYN Thor."
date: "2026-12-13 10:00"
slug: "boxxy"
category: "emulator"
tags:
  - xbox
  - android
  - dual screen
  - online
  - controller
generated: "ai"
media: []
source: "https://www.reddit.com/r/AynThor/comments/1yjc0d2/boxxy_an_original_xbox_emulator_built_for_the/"
project_page: "https://github.com/boxxy-emu/boxxy"
---

## Description

Boxxy is a port of xemu to Android on ARM64. It keeps xemu's emulation of the original Xbox hardware: the x86 CPU, the NV2A GPU, the MCPX audio and the rest. Around that it adds an Android app built for handhelds, with a game library, controller support, save states and dual-screen devices.

On the AYN Thor, the game plays on the top screen while the library, save states and in-game menu use the lower screen; you can move between screens with hotkeys or touch. Boxxy uses xemu's emulation core, so game compatibility generally follows xemu's compatibility list, though many games have not been tested on Boxxy yet and speeds on Android are lower than on a desktop PC.

## Features

- Game library with cover art, hero backgrounds and logos from SteamGridDB (needs your own free API key), fetched automatically as games are added.
- Showcase and grid views, a favourite game pinned to the front, and full controller navigation.
- Reads titles and title IDs straight from XISO images.
- Launch games from ES-DE.
- Vulkan renderer, with OpenGL ES as a fallback; custom Vulkan drivers such as Mesa Turnip can be loaded from a ZIP.
- Shaders compile in the background, so new effects don't freeze the game.
- Physical controllers with button remapping, plus an on-screen touch overlay that hides when a controller connects.
- 16:9 or 4:3 output, a per-game widescreen setting, brightness and the game's own gamma ramp.
- Optional performance overlay with frame-time graph.
- Xbox Live games online through Insignia, with a guided setup.
- Save slots with thumbnails.
- Quick Resume: leaving a game saves it, and the next launch picks up where you left off.
- Fast save states: the game pauses for about 0.1 s per save.
- Per-game settings, keyed by title ID, with built-in defaults for titles that need them.
- Dual-screen devices: the library and the in-game menu use the second screen.
- Frame pacing locked to the panel's real refresh rate, for judder-free output.
- Backup and restore of everything Boxxy keeps (the Xbox hard disk, saves, settings and artwork) to a folder of your choice.
- Updates itself from the repository's releases.

## Requirements

- Android 13 or later, on an ARM64 (arm64-v8a) device.
- A recent high-end SoC. The x86 CPU is emulated in software, so single-core speed matters most.
- Vulkan support is recommended.
- Your own Xbox system files, the same ones xemu needs: an MCPX boot ROM, a flash BIOS and a hard-disk image. Boxxy does not include them.
- Games as XISO images, dumped from discs you own.

## Setup guide

- Download `boxxy-<version>.apk` from the latest release and install it. Android asks you to allow installs from the app you opened it with (your browser or file manager).
- On first launch, the setup screen asks for the MCPX boot ROM, the BIOS and the hard-disk image.
- Add a folder of game images to the library.
- Optionally, enter a SteamGridDB API key under Settings for artwork.
- For online play, go to Settings > Network > Set up online play. Boxxy connects the emulated Xbox, points it at Insignia's servers, installs the dashboard Insignia needs from a copy you supply, and boots Insignia's registration disc. You make the account yourself, with a free code from insignia.live.
