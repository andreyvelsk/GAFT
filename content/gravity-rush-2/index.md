---
title: "Gravity Rush 2"
description: "An unofficial Android port of Gravity Rush 2 with dedicated AYN Thor dual-screen support."
date: "2026-12-02 08:36"
slug: "gravity-rush-2"
category: "game"
tags:
  - port
  - action rpg
  - map
  - controller
generated: "ai"
media:
  - type: "image"
    url: "/content/gravity-rush-2/preview.webp"
  - type: "image"
    url: "/content/gravity-rush-2/screenshot-2.webp"
  - type: "image"
    url: "/content/gravity-rush-2/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1ya7hdv/gravity_rush_2_running_on_the_ayn_thor_with/"
project_page: "https://github.com/gabew100/GR2port-android"
---

## Description

An unofficial ARM64 Android port of Gravity Rush 2 (based on Junmin Lee's GR2port for PC) built with the AYN Thor as the primary target. It runs locally on the Thor at a stable 30 FPS in many areas, uses the native Vulkan renderer shared with the desktop port, and translates the game's x86-64 code to ARM64 via FEXCore. It adds a dedicated Second Screen Companion for the Thor's lower display.

## Setup guide

- Install the APK on your Android device and open **GR2port**.
- Select your Gravity Rush 2 base game FPKG and the matching **v1.11 update** FPKG, then press **Install game**. After extraction and validation, the launcher shows **Play**.
- Optional: open **Graphics Settings** to tune the game before starting, then press **Save**. Press **Play** to start.
- You can also stage an extracted base game and update using ADB and the Python staging script.
- Download the latest release from the GitHub releases page.

## Features

- FPKG import: select your own base game and matching v1.11 update in the launcher; GR2port extracts and validates both packages.
- Graphics settings before you play: mobile presets, resolution, detail and FPS counter from the launcher, plus in-game System menus.
- Adaptive resolution and Snapdragon GSR 2 upscaling, with experimental 2× frame generation (30 FPS cap, 60 Hz SDR display).
- Gamepad, touchscreen and motion controls, including the Thor's built-in controller in Xbox mode, on-screen controller, and gyro/accelerometer fallback.
- Second Screen Companion: uses the Thor's lower display for the interactive map, mission tracker, gear and camera.
- Mobile graphics presets (Mobile Balanced, Mobile Performance, Mobile Quality) that cap rendering at 30 FPS with GSR 2 upscaling.

## Requirements

- An `arm64-v8a` device running Android 13 (API 33) or newer with a Vulkan 1.3 driver.
- Your own PS4 base game and matching **v1.11 update**, either as repacked PS4 packages (FPKGs) or extracted folders for developer staging. Official encrypted PlayStation packages are unsupported.
- About 28 GB (26 GiB) of free storage for the extracted base game and update, plus space for your original packages if you keep them on the device.
