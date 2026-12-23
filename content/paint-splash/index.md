---
title: "Paint Splash"
description: "A native Android port of Paper Mario: Color Splash (Wii U) for handhelds and phones with two displays or one, built around the AYN Thor."
date: "2026-12-18 12:00"
slug: "paint-splash"
category: "game"
project_page: "https://github.com/SomeComputerGuy/paintsplash"
media:
  - type: "image"
    url: "/content/paint-splash/preview.webp"
  - type: "image"
    url: "/content/paint-splash/cards.webp"
  - type: "image"
    url: "/content/paint-splash/settings.webp"
  - type: "image"
    url: "/content/paint-splash/compile.webp"
tags:
  - paper mario
  - rpg
  - wii u
  - recomp
---

## Description

Paint Splash is an open-source (MPL-2.0) native Android port of Paper Mario: Color Splash (Wii U), made by static recompilation: the game's PowerPC code is recompiled to native code for the device's processor, the Wii U system libraries it uses are reimplemented, and its graphics run on Vulkan. **Version 0.3.0 is the current beta release:** the game is playable on the AYN Thor, but bugs are expected and some features are still early versions. Back up your game save before updating.

- **Dual screen:** the TV picture on the top screen, the GamePad picture with touch on the bottom screen.
- **Extend:** fills the whole bottom screen, with a map of the level that shows rooms, Toads, items and ways out (early version).
- **Single-screen mode:** the whole game in one picture on devices with one display (early version).
- **Foldables:** both pictures at once on an unfolded phone, the game above and the GamePad below (early version).
- **TV over USB-C:** play on the TV with the device as the GamePad, or put it down and use a controller (not tried on a real TV yet).
- **Frame generation:** built-in, at 60 or 120 fps, or LSFG with the Lossless.dll from your own copy of Lossless Scaling.
- **Cutouts on the top screen,** cut with the sticks, the D-pad or a finger.
- **Controller only:** the game menu, cards and shops work with buttons, without touching the screen.
- **On-device compile:** the game code is compiled on the device at first setup.
- **GPU drivers:** the device's own driver; on Qualcomm devices also the bundled Turnip driver or your own Turnip driver package.
- **Resolution scaling** per screen.
- **Save states,** and **backup and restore** of your game save, save states and settings.
- **Continue where I left off:** saves your place when you leave and starts there next time.
- **Safe mode:** starts the plain game without the app's additions if something goes wrong.
- **In-app menu** that pauses the game, styled with art built from your game files, with controller navigation.

## Requirements

- Android 11 or newer.
- Your own decrypted copy of the game (USA, Europe or Japan), as a `.wua` archive. The app contains no game files; setup checks the game's executable and refuses unknown versions.

## Setup guide

1. Download the APK from the [releases page](https://github.com/SomeComputerGuy/paintsplash/releases) and install it: `arm64-v8a` for almost every device, `x86_64` only for devices with an Intel or AMD processor.
2. Open the app and pick your `.wua` archive, or the folder it is in.
3. Wait while the app compiles the game code; this runs once at first setup.
4. For Lossless frame generation, use **Select Lossless.dll** in the app's options.

**Updating from v0.2.0:** install the new APK over the old one. Your game save stays, and the `.wua` is not needed again. The game code is prepared once more at the first start.

## Recommended settings

On an AYN Thor, choose the **AYN Thor** profile in the menu under Graphics (it is the default for a new installation). It sets:

- Rendering resolution: top screen 1080p, bottom screen Automatic
- Dynamic resolution: Off
- Picture quality options on
- Frame rate: 60 fps, built-in
- Bottom screen shape: Extend

For Lossless frame generation instead, choose a Lossless frame rate and, under Lossless Scaling, Mode Performance, Motion detail 100%.

## Known issues

- This is a beta: bugs are expected.
- Save states from v0.2.0 are not supported. Save inside the game before you update; your game save stays.
- Extend, single-screen mode and both pictures on a foldable are early versions.
- With built-in frame generation, other characters still move at 30 fps.
- Tested mainly on the AYN Thor, and played on Google Pixel phones. Phones with a Mali or Xclipse graphics chip, Samsung foldables and the `x86_64` APK have not been tried on real devices.
