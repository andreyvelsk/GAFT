---
title: "ZeroRanger (Twinport)"
description: "Native Android port of ZeroRanger that runs from your own Steam copy, with a second-screen companion on dual-screen handhelds."
date: "2026-12-25 10:00"
slug: "zeroranger-twinport"
category: "game"
project_page: "https://github.com/twinportgames/twinport-zeroranger"
media: []
tags:
  - pc
  - port
  - controller
  - offline
---

## Description

ZeroRanger for Android plays the PC game natively, using the open-source Butterscotch GameMaker runner. No game data is included: you import the files from your own Steam copy, and the app checks every file before the game can start. It has no network access, ads or analytics. Part of the Twinport series of Android ports. Licence: AGPL-3.0.

## Features

- A real gamepad, with the game's own controller prompts.
- Second screen in the game's own style: lives, bombs, multiplier and time, the weapons you own, the stage's collectibles and your ship, the song title, the game's ALERT and WARNING flashes and its boss bar. It shows nothing the game isn't showing, and it's touch-only, so the controller always drives the game.
- Launcher and pause menu drawn with the game's own art, read from your copy at run time, with a ship to flick on the second screen.
- Works on single-screen devices too; the companion becomes a slide-out drawer.
- Save export and import, file verification after import.

## Setup guide

1. Install the APK from the project's Releases page (arm64, Android 11 or newer), or add it to Obtainium.
2. Copy the ZeroRanger folder from your Steam library (the one with `data.win`) onto the device, as a folder or a zip.
3. Open the app and tap **IMPORT FOLDER** or **IMPORT ZIP**. The app copies and verifies the files (about 137 MB).
4. Tap PLAY. On a dual-screen handheld the companion appears on the second display.

## Tips

- The Android Back button opens the app menu (Resume, Settings, Save export, To launcher).

## Known issues

- The continues count is not on the companion yet; it comes in a later release.
- The companion in the game's sideways (TATE) and portrait rotations was not covered by this release's device checks.
- The app does not check which ZeroRanger build you import; it was tested against one Steam build.
- Tested on the Retroid Pocket Duo only. AYN Thor reports are welcome.
- No in-app updater yet; update through Obtainium or by installing the new APK over the old one.
