---
title: "CIA/NDS Decryptor"
description: "Decrypt your own 3DS, DS/DSi and Wii U dumps on the Thor itself, ready for emulators."
date: "2026-12-10 19:00"
slug: "cia-nds-decryptor"
category: "tool"
project_page: "https://github.com/SomeComputerGuy/cia3dsnds-android"
media:
  - type: "image"
    url: "/content/cia-nds-decryptor/preview.webp"
  - type: "image"
    url: "/content/cia-nds-decryptor/3ds.webp"
  - type: "image"
    url: "/content/cia-nds-decryptor/start.webp"
tags:
  - ds
  - wii u
  - android
  - system utility
  - offline
---

## Description

CIA/NDS Decryptor decrypts your own legally-dumped Nintendo 3DS, DS/DSi and Wii U games directly on the device, with no PC step. It is a fork of [cia3ds-android](https://github.com/Hinoaaaaaf212/cia3ds-android) that adds DS/DSi and Wii U support.

- **3DS:** `.cia` and `.3ds` in, fully decrypted `.cia`, `.cci` or `.3ds` out, for 3DS emulators that need plaintext content such as Azahar.
- **DS/DSi:** `.nds`, `.dsi` and `.srl` in, plus DSiWare `.cia` files. Save as `.nds` or `.dsi`, optionally trimmed.
- **Wii U:** `.wud`/`.wux` disc images and title folders (NUS or installed) in, `.wua` out for Cemu. Also converts between `.wux` and `.wud`. Add your own disc and title keys in Settings; the app ships no game keys and downloads no game content.
- **Bundle:** put a game, its update and DLC into one file (`.bcci` for 3DS, `.wua` for Wii U), or unpack one.
- Pick several files, a folder or a zip: they are processed as a batch in the background.

## Setup guide

1. Download the latest APK from the [releases page](https://github.com/SomeComputerGuy/cia3dsnds-android/releases/latest), or add the repository to Obtainium.
2. Open the app and pick a file, several files, a folder or a `.zip`.
3. Pick the output format, tap **Decrypt and save**, and choose where to save it.

For Wii U, add your keys first in **Settings > WiiU Decryption Settings**.

The app installs alongside the original cia3ds-android; it has its own package ID.

## Known issues

- Only decrypts: it does not re-encrypt games.
- Decrypted DSi images keep the original signature, so they are for emulators, not for signature-checking hardware.
