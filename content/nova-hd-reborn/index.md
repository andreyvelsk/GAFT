---
title: "N.O.V.A. HD Reborn"
description: "A community port of the classic iOS/Android sci-fi FPS N.O.V.A. HD with full controller support and a dual-screen tactical visor for the AYN Thor."
date: "2026-11-30 15:53"
slug: "nova-hd-reborn"
category: "game"
tags:
  - fps
  - shooter
  - port
  - controller
  - android
generated: "ai"
media:
  - type: "image"
    url: "/content/nova-hd-reborn/preview.webp"
  - type: "image"
    url: "/content/nova-hd-reborn/screenshot-2.webp"
source: "https://www.reddit.com/r/AynThor/comments/1y8jo0i/nova_hd_back_from_the_grave/"
project_page: "https://github.com/Retro-Recomp/N.O.V.A.-HD-Reborn"
---

## Description

N.O.V.A. HD Reborn is an unofficial reverse-engineering and controller-compatibility project for the original N.O.V.A. HD Android game. It is a community-made Smali modification of the original Android package that adds physical-controller input and a first-launch installer for the bundled game data. The released community build identifies itself as version 1.1.5 (version code 115); it is not an official Gameloft 1.1.5 release.

This is a fan-made project and is not affiliated with or endorsed by Gameloft. N.O.V.A. and its original code, art, audio, and other game content remain the property of their respective rights holders.

## Features

- Full physical-controller support with a complete button mapping.
- On AYN Thor, companion controls open on the lower display while the game stays on the upper display; on AYN Odin 2 they can open on a connected secondary display.
- The lower panel renders a N.O.V.A. tactical visor touch layout with quick controls for weapon switching, reloading, firing, throwing grenades, jumping, suit abilities, puzzle rotation, pausing, and D-pad navigation.
- The panel opens automatically when the game resumes and reopens if the system dismisses it; it is immersive, keeps the screen awake, and does not take window focus.
- The APK includes the game data and installs it on first launch.

Controller mapping:
- Left stick: Move
- Right stick: Camera
- R2: Fire
- L2: Throw grenade
- L1: Previous weapon
- Y / R1: Next weapon
- A: Jump
- B: Reload
- X: Suit ability
- L3 / R3 / Select: Rotate puzzle
- Start: Pause
- D-pad: Navigate menus

## Setup guide

- Download and install the latest release from the [releases page](https://github.com/Retro-Recomp/N.O.V.A.-HD-Reborn/releases/latest).
- The APK includes the game data. On first launch it installs the bundled files into `/sdcard/gameloft/games/nova` before starting the game; keep the app open during extraction. Existing files not included in the bundle are preserved.
- If Android reports a signature conflict with another installed copy, uninstall that copy before installing this build.
- Android 14 and newer may block APKs that target very old Android versions; install with adb if needed using `adb install --bypass-low-target-sdk-block nova-reborn-1.1.5-with-game-data.apk`.

## Known issues

- The original native library contains text relocations and is 32-bit (`armeabi-v7a`) only; 64-bit-only devices are not supported.
- Raising the target SDK prevents the native library from loading.
- The tactical visor panel does not show a game map because the original native game does not expose map or player-position data to the Android layer.
- The panel needs Android 4.2 (API 17) or newer.
