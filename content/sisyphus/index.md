---
title: "Sisyphus"
description: "Offline PuzzleScript player for dual-screen handhelds: the puzzle on top, and undo, restart, controls and a paged notebook on the second screen."
date: "2026-12-24 08:40"
slug: "sisyphus"
category: "app"
project_page: "https://github.com/twinportgames/twinport-sisyphus"
media:
  - type: "image"
    url: "/content/sisyphus/preview.webp"
  - type: "image"
    url: "/content/sisyphus/companion.webp"
  - type: "image"
    url: "/content/sisyphus/gallery.webp"
tags:
  - notes
  - offline
  - controller
  - touch controls
---

## Description

Sisyphus is an Android app for PuzzleScript games (Sokoban-style block-pushing puzzles). It runs the official PuzzleScript player fully offline, with native gamepad controls. It comes with a shelf of hand-picked games and can download any PuzzleScript game by gist ID or puzzlescript.net link. No games are bundled: each one is fetched from its author's public gist and shown with attribution. Part of the Twinport series. Licence: MIT.

## Features

- Second screen during play: the game's title on a plate in its own colours, the level, big Undo and Restart buttons, a controls reference, and a paged notebook (top-screen snapshots, freehand ink, typed notes), one per game.
- Notebooks live apart from the games: deleting a game keeps its notebook and progress, and they come back if you download it again.
- On the start screen and in the gallery, the second screen holds a boulder: push it up the hill (by touch, or hold R1), count your summits, and watch it roll back down. One must imagine Sisyphus happy.
- One construction-grid look for every screen, set in PuzzleScript's own pixel font.
- The companion is touch-only; the controller always drives the game, whichever screen has focus.
- Pause menu (Start, Select or Back) with Touch controls (Auto / On / Off) and an FPS counter.
- Updates: install with Obtainium (recommended) or Recompa, or download the APK and let the app check GitHub once a day. Updates are checked against the signing key and SHA-256 before install; the check is anonymous and can be turned off.

## Setup guide

1. Install the APK from the [releases page](https://github.com/twinportgames/twinport-sisyphus/releases/latest), or add it to Obtainium from the button in the project's README.
2. Pick a game from the shelf, or paste a gist ID or puzzlescript.net link to download one (needs network once; play is offline afterwards).
3. Play: D-pad or left stick moves, A acts, B undoes, X restarts, Start opens the menu.

## Tips

- The notebook is handy for long puzzles: tap SHOT to keep a snapshot of the level, then draw your plan on top.

## Known issues

- GitHub limits unauthenticated downloads to 60 per hour; if a download is refused, try again later.
- Tested on the Retroid Pocket Duo. AYN Thor reports are welcome.
