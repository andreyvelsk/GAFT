---
title: "link to the past 2d hd for android"
description: "An unofficial native Android adaptation of the A Link to the Past HD-2D remaster, built for dual-screen handhelds like the AYN Thor."
date: "2026-12-31 09:07"
slug: "link-to-the-past-2d-hd-for-android"
category: "game"
tags:
  - zelda
  - a link to the past
  - android
  - port
  - touch controls
generated: "ai"
media:
  - type: "image"
    url: "https://raw.githubusercontent.com/ocarina-of-code/link-to-the-past-2d-hd-for-android/refs/heads/main/docs/screenshots/thor-overworld-rain.png"
source: "https://github.com/ocarina-of-code/link-to-the-past-2d-hd-for-android"
project_page: "https://github.com/ocarina-of-code/link-to-the-past-2d-hd-for-android"
---

## Description

An unofficial Android adaptation of the community HD-2D remaster of *The Legend of Zelda: A Link to the Past*, designed for dual-screen Android gaming handhelds like the AYN Thor. It preserves the desktop remaster's dramatic 3D environments and original pixel-art gameplay while taking advantage of a dedicated second screen, rather than merely making the Windows project run on Android. The AYN Thor Pro is the primary development and validation target.

- **Upper screen (1920 × 1080):** full-screen HD-2D gameplay, retaining the desktop renderer's lighting, shadows, camera and visual effects.
- **Lower screen:** a dedicated companion interface with a live map, gear and inventory tabs, and touch controls.

The original game is required: the app uses locally supplied, compatible game data. No ROM, extracted game data or original soundtrack is included.

## Features

- **Original HD-2D renderer:** textured 3D terrain, dynamic shadows and lighting, classic pixel-art characters, weather, visual effects, and configurable camera and sharpness.
- **Native ARM64 Android:** an OpenGL ES 3.2 adaptation of the desktop renderer, rather than a streamed or emulated Windows application.
- **Dual-screen AYN Thor layout:** full-screen gameplay on the upper display with a live map, gear, inventory, and touch controls on the lower display.
- **Performance-oriented rendering:** native compiler optimizations and conservative geometry rejection skip work that cannot affect the image, while full-quality settings and original effects remain available.
- **Separate game storage:** independent application identity, configuration and saves so the build can coexist with other ports.

## Requirements

- A compatible **ARM64 Android device** supporting OpenGL ES 3.2, floating-point color attachments and float blending. The tested AYN Thor Pro meets these requirements.
- Your own lawfully obtained, compatible original USA SNES ROM (.sfc or .smc). No additional extraction patch or game assets file is necessary.
- The signed ARM64 Android APK from GitHub Releases and a supported controller. The companion interface also supports touch.
- No rooting, firmware modification or system performance changes are required.

## Setup guide

Download and install the latest signed ARM64 APK from GitHub Releases ([latest release](https://github.com/ocarina-of-code/link-to-the-past-2d-hd-for-android/releases/latest)). You do not need a PC, Android Studio, USB debugging, root, or custom firmware.

1. On your handheld, open the release page and download the Android APK (not the source-code ZIP).
2. Open the downloaded APK in your device's file manager. Android may ask you to allow installations from that app; grant permission only if you trust the download and then tap **Install**.
3. Open **Link to the Past 2D-HD** from your app drawer. You can turn the installer permission back off afterwards.
4. On the welcome screen, tap **Select ROM** and choose your own compatible, unmodified USA-region SNES game file (.sfc or .smc).
5. Wait for the one-time preparation to finish. The embedded local extractor reads the ROM and generates the data needed by the engine; no separate patch, PC build, or pre-extracted asset download is required.
6. On later launches the game starts directly. If you have an existing compatible game asset file from another installation, the optional **Import existing game assets** route remains available.

On the tested Thor configuration, the game opens on the upper screen and the companion map, gear, and inventory interface uses the lower screen. Press **START** to open inventory, then **SELECT** to reach the original Save & Quit screen. Press the left stick (L3) for the port settings and save states. Back up your saves before updating.
