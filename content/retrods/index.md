---
title: "NFL 2K5 DS"
description: "ESPN NFL 2K5 on dual-screen Android handhelds, with play-calling, audibles and hot routes on the second screen."
date: "2026-11-30 16:09"
slug: "retrods"
category: "emulator"
tags:
  - sports
  - touch controls
  - hud
  - xbox
  - nfl 2k5
generated: "ai"
media:
  - type: "image"
    url: "/content/retrods/preview.webp"
  - type: "image"
    url: "/content/retrods/screenshot-2.webp"
  - type: "image"
    url: "/content/retrods/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1y7wl0n/are_you_ready_for_some_football_nfl_2k5_ds/"
project_page: "https://github.com/iosue-iulianus/retro-ds"
---

## Description

NFL 2K5 DS brings ESPN NFL 2K5 to dual-screen Android handhelds. The game runs on the top screen with the play-call overlay stripped out completely, and the bottom screen lets you tap to call plays, formations and audibles, and tap or drag receivers at the line for hot routes. The project is built on hakuX, an Xbox emulator for Android, and required reverse-engineering the game to work out how it lays out plays, players, and all the field, stadium and UI artwork from your disc.

## Features

- The top screen strips out the play-call overlay completely.
- The bottom screen lets you tap to call plays, formations and audibles.
- Tap or drag receivers at the line to set hot routes.
- Installs alongside your regular hakuX without touching it.
- The bottom screen lays itself out for whatever display it is on.

## Setup guide

Download the test build (hakuX DS dev-1) from the [releases page](https://github.com/iosue-iulianus/hakux-ds/releases/tag/dev-1) and install it on your handheld. It installs alongside your regular hakuX without touching it. You will need your own NFL 2K5 (USA) disc image to play.

## Known issues

- Only tested on the Retroid Pocket Duo; the bottom screen layout was checked at the Thor's 1240x1080 resolution on PC but has not been run on real Thor hardware.
- A memory bug that crashed NFL 2K5 when loading a game on some devices (such as the Pocket Duo) has been fixed and sent back to hakuX.
