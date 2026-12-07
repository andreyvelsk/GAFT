---
title: "TwiceBaked"
description: "Run your Steam copy of Brotato natively on Android handhelds with Workshop mods and a live second-screen stats panel."
date: "2026-12-07 06:59"
slug: "twicebaked"
category: "game"
tags:
  - roguelike
  - dual screen
  - steam
  - android
  - mod
generated: "ai"
media: []
source: "https://www.reddit.com/r/AynThor/comments/1yegr96/brotato_recompile_sort_of_steam_version_running/"
project_page: "https://github.com/minic00pers/TwiceBaked"
---

## Description

TwiceBaked runs your Steam copy of **Brotato** natively on Android handhelds and phones, with Steam Workshop mods and a live second-screen panel on dual-screen devices like the AYN Thor. It contains **no game files** — you need to own Brotato on Steam. It signs in to your Steam account with a QR code (scan it in the Steam mobile app — your password is never entered), downloads only the files your account owns, and runs them. TwiceBaked runs the game's own `Brotato.pck` on a Godot 3 runtime built for Android ARM64.

## Setup guide

- Download and install the latest APK from the [Releases page](https://github.com/minic00pers/TwiceBaked/releases/latest), or add the repository to Obtainium.
- Requires Android 10+ on ARM64 and your own copy of Brotato on Steam.
- Sign in with the Steam QR code using the Steam mobile app.
- Download the game from the Play tab.

## Features

- **Steam sign-in by QR code**: scan it with the Steam mobile app. Your password is never entered, and the sign-in is remembered.
- **Game download from your own Steam account**, with resume and repair. Pick a Steam branch (public, beta, ...); the home screen shows which branch and build is installed and offers to switch or update. Owned DLC (Abyssal Terrors, Primal Dread) is detected and enabled.
- **Native Godot 3 runtime** built for Android ARM64 from the engine branch Brotato uses.
- **Steam Workshop mods**: search and sort the Workshop, install, enable/disable, reorder and remove mods. They're loaded by the game's own Godot Mod Loader.
- **Second screen** on dual-screen handhelds (AYN Thor): a live panel in the game's own style with the HP bar (and Tardigrade shields), wave and timer, equipped weapons as icons, and the full Primary / Secondary stats. Outside a run it shows the title logo. Touching it never takes the controller away from the game.
- **Controller and touch** support.
- Progress and achievements (Brotato's challenges) are saved on the device and kept separate from Steam Cloud and Steam achievements.

## Known issues

- Beta branches that need a password aren't supported.
- A future Brotato build on a newer Godot engine may need TwiceBaked's engine updated first.
- Single-screen devices get the game only; the stats panel needs a second display.
