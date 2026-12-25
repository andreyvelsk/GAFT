---
title: "Void Stranger (Twinport)"
description: "Native Android port of Void Stranger that runs from your own Steam copy, with a second-screen companion on dual-screen handhelds."
date: "2026-12-25 10:00"
slug: "void-stranger-twinport"
category: "game"
project_page: "https://github.com/twinportgames/twinport-voidstranger"
media:
  - type: "image"
    url: "/content/void-stranger-twinport/preview.webp"
  - type: "image"
    url: "/content/void-stranger-twinport/notebook.webp"
  - type: "image"
    url: "/content/void-stranger-twinport/opening.webp"
tags:
  - pc
  - port
  - controller
  - offline
---

## Description

Void Stranger for Android plays the PC game natively, using the open-source Butterscotch GameMaker runner. No game data is included: you import the files from your own Steam copy, and the app checks every file before the game can start. It has no network access, ads or analytics. Part of the Twinport series of Android ports. Licence: AGPL-3.0.

## Features

- Native gamepad input with the game's own controller prompts.
- Second screen in the game's own style: the game's HUD row (floor, locusts) moves there, plus a paged notebook (snapshots of the top screen, freehand ink, typed notes). It shows nothing the game hasn't shown you, and it's touch-only, so the controller always drives the game.
- Launcher and companion drawn with the game's own lettering, read from your copy at run time.
- A locust-catching toy on the launcher's second screen.
- Optional FPS counter, drawn in the game's own HUD style.
- Works on single-screen devices too; the companion becomes a slide-out drawer.
- Saves persist across restarts; save export and import.

## Setup guide

1. Install the APK from the project's Releases page (arm64, Android 11 or newer), or add it to Obtainium.
2. Copy the Void Stranger folder from your Steam library (the one with `data.win`) onto the device, as a folder or a zip.
3. Open the app and tap **IMPORT FOLDER** or **IMPORT ZIP**. The app copies and verifies the files.
4. Tap PLAY. On a dual-screen handheld the companion appears on the second display.

## Tips

- The notebook's SHOT button snapshots the top screen onto the current page.

## Known issues

- Only Steam build 1.1.3 was tested; other builds import with a warning.
- Tested on the Retroid Pocket Duo only. AYN Thor reports are welcome.
- No in-app updater yet; update through Obtainium or by installing the new APK over the old one.
