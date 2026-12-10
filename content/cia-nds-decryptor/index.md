---
title: "CIA/NDS Decryptor"
description: "Decrypt your own 3DS (.cia/.3ds) and DS/DSi (.nds/.dsi/.srl) dumps on the Thor itself, ready for emulators."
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
  - android
  - system utility
  - offline
---

## Description

CIA/NDS Decryptor decrypts your own legally-dumped Nintendo 3DS and DS/DSi games directly on the device, with no PC step. It is a fork of [cia3ds-android](https://github.com/Hinoaaaaaf212/cia3ds-android) that adds DS and DSi support.

- **3DS:** `.cia` and `.3ds` in, fully decrypted `.cia`, `.cci` or `.3ds` out, for 3DS emulators that need plaintext content such as Azahar.
- **DS/DSi:** `.nds`, `.dsi` and `.srl` in, plus DSiWare `.cia` files (DSi downloads installed on a 3DS). The secure area and, for DSi-enhanced and DSi-only titles, the DSi modcrypt are decrypted. Save as `.nds` or `.dsi` (your choice), optionally trimmed. The preview shows the game's icon.
- Zips with many files, including mixed 3DS and DS/DSi, are processed as a batch in the background.

Tested on the AYN Thor: a DSi-enhanced game (Pokémon Black 2) decrypted to `.dsi` and loaded fine, and a 3DS game (Pokémon Sun) is shown with its 3DS output formats. DS and DSi outputs were also checked byte for byte against ndstool and twltool with real cartridge dumps.

## Setup guide

1. Download the latest APK from the [releases page](https://github.com/SomeComputerGuy/cia3dsnds-android/releases/latest), or add the repository to Obtainium.
2. Open the app and pick a `.cia`, `.3ds`, `.nds`, `.dsi` or `.srl` file, or a `.zip` of them.
3. Pick the output format, tap **Decrypt and save**, and choose where to save it.

The app installs alongside the original cia3ds-android; it has its own package ID.

## Known issues

- Only decrypts: it does not re-encrypt DS/DSi games.
- Decrypted DSi images keep the original signature, so they are for emulators, not for signature-checking hardware.
