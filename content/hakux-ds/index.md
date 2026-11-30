---
title: "hakuX DS"
description: "An unofficial dual-screen fork of the hakuX Xbox emulator that puts ESPN NFL 2K5's live playbook and pre-snap controls on the bottom screen."
date: "2026-11-30 19:18"
slug: "hakux-ds"
category: "emulator"
tags:
  - xbox
  - nfl 2k5
  - sports
  - touch controls
  - hud
generated: "ai"
media:
  - type: "image"
    url: "/content/hakux-ds/preview.webp"
  - type: "image"
    url: "/content/hakux-ds/screenshot-2.webp"
  - type: "image"
    url: "/content/hakux-ds/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1y7wl0n/are_you_ready_for_some_football_nfl_2k5_ds/"
project_page: "https://github.com/iosue-iulianus/hakux-ds"
---

## Description

hakuX DS is an unofficial dual-screen fork of hakuX, the original Xbox emulator for Android. The game runs on the top screen exactly as hakuX runs it, while the bottom touch screen shows what the game would have put on a second screen if it had one, drawn live from your disc and the running game.

Currently **ESPN NFL 2K5 (USA)** is the only game with second-screen support. Other Xbox games run normally on one screen just as in standard hakuX. The app is built for and tested on the Retroid Pocket Duo; the AYN Thor's 1240x1080 bottom-screen layout has been verified on PC but not yet on real hardware.

## Features

- **Clean top screen:** while you call a play, the play-call panel is stripped off the top screen completely, leaving the 3D field view full-screen with the score bar in place.
- **Live playbook on the bottom screen:** formations and packages drawn large on the current stadium's turf (yard numbers, midfield logo, end zones), aligned to the ball's hash, with every player shown in place with their jersey number.
- **Play cards** using the game's own play art, with routes, blocks, zones, blitzes, and each play's key player.
- **Offensive personnel on defense:** shows the offense's package name and TE / RB / WR counts so you never call a defense blind.
- **Pre-snap at the line:** on offense, tap a receiver and pick a route (or drag from the receiver) to draw a hot route in yellow, flip the play or its routes, or tap **Audible** to see your three audibles as cards. On defense, tap to shift the D-line, linebackers, or secondary.
- **Controller-only inputs:** every tap is translated into normal Xbox button presses; hakuX DS reads guest memory but never writes to it, and your physical controls keep working as usual.
- **No bundled game assets:** all play art, fonts, button sprites, and stadium field textures are read from your own disc image at runtime.

## Requirements

- An arm64 Android device with Vulkan (same requirements as hakuX).
- Your own image (ISO or XISO) of **ESPN NFL 2K5 (USA)**, dumped from a disc you own.
- No BIOS, MCPX ROM, or hard disk image is needed.
- hakuX DS does not include any copyrighted Xbox software or game data.

## Setup guide

Download the APK from the [latest dev release](https://github.com/iosue-iulianus/hakux-ds/releases/latest). Dev releases are test builds, so expect rough edges.

The app installs **beside** the release version of hakuX as a separate app ("hakuX DS Debug") with its own settings and saves, so your existing hakuX install is untouched. On dual-screen devices the game runs on the main display and the second screen opens automatically on the secondary display; on single-screen devices hakuX DS behaves like standard hakuX.
