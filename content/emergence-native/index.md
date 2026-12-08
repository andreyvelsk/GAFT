---
title: "Emergence Native"
description: "Native Android ports of the four Xbox 360 Gears of War campaigns, built for the AYN Thor's two screens."
date: "2026-12-08 08:11"
slug: "emergence-native"
category: "game"
tags:
  - gears of war
  - xbox 360
  - recomp
  - shooter
  - achievements
generated: "ai"
media:
  - type: "image"
    url: "/content/emergence-native/preview.webp"
  - type: "image"
    url: "/content/emergence-native/screenshot-2.webp"
  - type: "image"
    url: "/content/emergence-native/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1yffcc1/gears_of_war_1_2_3_and_judgment_go_handheld/"
project_page: "https://github.com/Oxide-Shift/EmergenceNative"
---

## Description

Emergence Native is an unofficial fan project that brings the four Xbox 360 Gears of War campaigns — *Gears of War*, *Gears of War 2*, *Gears of War 3* (with *RAAM's Shadow*) and *Gears of War: Judgment* — together in one Android app. Each game's original PowerPC CPU code is translated ahead of time into native ARM64 code that runs directly on the handheld, rather than being emulated while you play. A runtime supplies the Xbox services the games expect, and the renderer handles Xbox graphics through Vulkan and a bundled Mesa Turnip driver for Adreno GPUs, with the option to switch to your device's own driver or a driver zip in Settings.

On the AYN Thor the game fills the upper screen while the lower one holds the library, settings and session controls; single-screen handhelds and phones get the same launcher on one landscape display. You can import a Xenia save, play the next chapter on Android, and export it back to your PC. The original achievements are included, with a hub that gathers all four campaigns. Updates to the game code, engine and graphics driver arrive inside the app, each signed and with a one-step rollback. The launcher is available in English, Spanish, Brazilian Portuguese, French, Polish, Russian, Korean and Traditional Chinese.

## Features

- **Four campaigns, one app:** *Gears of War*, *2*, *3* (with *RAAM's Shadow*) and *Judgment*. Install only the ones you want.
- **Native ARM64 code:** each game's PowerPC code is translated ahead of time, not emulated while you play.
- **Finds your files for you:** disc images, extracted folders and title updates on the device or microSD card, even inside `.zip` and `.7z`.
- **One screen or two:** on a Thor the game fills the top screen; the lower one holds the menus and sleeps while you play. Phones and single-screen handhelds get the same launcher on one landscape screen.
- **Backups that look after themselves:** saves, checkpoints, achievements, launcher settings and each game's own options, copied a few seconds after they change.
- **Updates inside the app:** game code, engine and graphics driver update by themselves, each signed and with a one-step rollback.
- **Achievements:** a medal pops over the action, and the hub gathers all four campaigns.
- **Eight languages:** English, Spanish, Brazilian Portuguese, French, Polish, Russian, Korean and Traditional Chinese.

## Setup guide

1. Download the latest Emergence Native APK from GitHub Releases and install it. If Android asks, allow installs from that source once.
2. Have your own Xbox 360 disc images (`.iso`) or extracted game folders and matching title updates ready, anywhere on the device or microSD card. Zipped is fine. No games or DLC are included. *Gears of War* needs **TU5**, *Gears of War 2* and *3* need **TU6**, and *Gears of War: Judgment* needs **TU4**.
3. Open the app and follow the walkthrough. It checks your device, finds your files, and guides you through installation. The launcher picks out each title update by its exact fingerprint, so a folder full of differently numbered copies is fine.
4. Choose where the games live. Device storage is recommended: installs run several times faster than on a microSD card, and games load faster.
5. Pick a game and press **Play now**. The first launch spends a few minutes preparing shaders; after that it starts quickly. **Recommended** chooses a graphics preset for your GPU.

You'll need a 64-bit Android handheld or phone with a supported Snapdragon/Adreno chip, Android 11 or later, about 8 GB of RAM, and a built-in or paired controller. Each game takes about 8 GB of storage.

## Known issues

All four campaigns are still experimental and single-player for now. Expect some pop-in and occasional visual glitches. Typical frame rates on the AYN Thor (Snapdragon 8 Gen 2):

- **Gears of War** (TU5): 25–30 fps. Some pop-in, most in the later acts; a brief flicker in the cutscene after the prison; a rare crash as the resonator cutscene starts.
- **Gears of War 2** (TU6): 25–30 fps. Some shadow flicker; pop-in at Sinkhole.
- **Gears of War 3 + RAAM's Shadow** (TU6): 27–30 fps. Late-loading textures; a rare one-frame shard can still flash on Locust stalks in fights.
- **Gears of War: Judgment** (TU4): 25–30 fps. Black rectangles in Act III; pop-in after some camera cuts.
