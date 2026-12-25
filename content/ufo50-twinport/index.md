---
title: "UFO 50 (Twinport)"
description: "Native Android port of UFO 50 that runs from your own Steam copy, with a second-screen companion on dual-screen handhelds."
date: "2026-12-25 09:15"
slug: "ufo50-twinport"
category: "game"
project_page: "https://github.com/twinportgames/twinport-ufo50"
media: []
tags:
  - pc
  - port
  - controller
  - offline
---

## Description

UFO 50 for Android plays the PC game natively, using the open-source Butterscotch GameMaker runner. No game data is included: you import the files from your own Steam copy, and the app checks every copy before the game can start. It has no network access, ads or analytics. Part of the Twinport series of Android ports. Licence: AGPL-3.0.

## Features

- A real gamepad, with the game's own controller prompts.
- Second screen in the game's own style. In the hub: the 50-cartridge SHELF with RANDOM, an INFO card and the game's own CONTROLS lines with button icons. While a game runs: a PLAYING page (session clock, controls, goals, records), INFO and WINS. It shows nothing the game hasn't shown you, and it's touch-only, so the controller always drives the game.
- Launcher drawn with the game's own logo and lettering, read from your copy at run time, with a cartridge to spin on the second screen.
- Works on single-screen devices too; the companion becomes a slide-out drawer.
- Save export and import, file verification after import.

## Setup guide

1. Install the APK from the project's Releases page (arm64, Android 11 or newer), or add it to Obtainium.
2. Copy the UFO 50 folder from your Steam library (the one with `data.win`) onto the device, as a folder or a zip.
3. Open the app and tap **IMPORT FOLDER** or **IMPORT ZIP**. The app copies and verifies the files (about 480 MB).
4. Tap PLAY. On a dual-screen handheld the companion appears on the second display.

## Tips

- On the shelf, RANDOM rolls a cartridge and a tap on any cartridge moves the hub's cursor to it.
- The Android Back button opens the app menu (Resume, Settings, Save export, Quit to launcher).

## Known issues

- All 50 games start, but not every one has been played through on a device. Reports with `logs/latest.log` are welcome.
- The app does not check which UFO 50 build you import; it was tested against one Steam build.
- Tested on the Retroid Pocket Duo only. AYN Thor reports are welcome.
- No in-app updater yet; update through Obtainium or by installing the new APK over the old one.
