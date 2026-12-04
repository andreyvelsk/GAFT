---
title: "TagForce-Duo"
description: "A dual-screen companion for Yu-Gi-Oh! GX Tag Force 3 that runs the PSP game on the upper screen and shows card details, life points and deck recipes on the lower screen."
date: "2026-12-04 06:29"
slug: "ppsspp-duo"
category: "emulator"
tags:
  - psp
  - card game
  - hud
  - dual screen
generated: "ai"
media:
  - type: "image"
    url: "/content/ppsspp-duo/preview.webp"
  - type: "image"
    url: "/content/ppsspp-duo/screenshot-2.webp"
source: "https://www.reddit.com/r/AynThor/comments/1ybwibu/tagforceduo_v050_builtin_updater_5_languages_and/"
project_page: "https://github.com/shen61x/PPSSPP-Duo-TagForce"
---

## Description

TagForce-Duo is a dual-screen companion for Yu-Gi-Oh! GX Tag Force 3 on Android handhelds, built as an unofficial fork of PPSSPP-Duo, which itself is based on the PPSSPP PSP emulator.

The PSP game runs unchanged on the upper screen. The lower screen shows what the game knows but shows only small or not at all: the selected card with its full text and HD artwork from your own disc, both players' life points, turn and phase, a deck recipe browser and a set of optional game aids.

No game files are included. You need your own copy of the game (Yu-Gi-Oh! GX Tag Force 3, Europe, `ULES01183`, disc version 1.02). The app reads card art and text from that copy at runtime and stores nothing extra.

## Setup guide

1. Download `TagForce-Duo-<version>-arm64.apk` and its `.sha256` file from the [latest release](https://github.com/shen61x/PPSSPP-Duo-TagForce/releases/latest).
2. Check the file (compare the SHA-256 shown in the release notes).
3. Install the APK on the device (allow installing apps from this source when Android asks). Updates install over the previous version because every release is signed with the same key.
4. Start TagForce-Duo, open your Tag Force 3 image with the PPSSPP file browser and start the game. The companion appears on the second screen.
5. Saves live in the app's own storage. To move an existing save in, use **Tag Force 3 saves → Import** in the emulator's main menu; export your saves the same way before uninstalling.

Obtainium: add the repository, set the APK filter to `TagForce-Duo-.*-arm64\.apk$` and leave pre-releases off.

From version 0.5.0 on, Settings → System → **Updates** finds and installs new versions. Try the game aids and deck functions with a copy of your save first, and export your saves before using them.

## Features

- **Lower screen during a duel:** life points of both sides, turn, phase and active side; the selected visible card with name, level, attribute, type, current ATK/DEF, HD artwork and full card text from your disc, in the game's language. Tap the art to zoom. Only public information is shown — the opponent's hidden cards are never revealed.
- **Upper screen during a duel:** *Duo field* (on by default) draws the duel field itself in true 16:9 with no stretching and no black bars; *duel speed* 1×, 2× or 4× with optional 60 FPS at 2× and 4×; holding a button runs the duel at normal speed.
- **Lower screen outside duels:** main menu with version, ready indicator, deck recipes card and settings tiles; the game's 462 deck recipes of 125 characters grouped by character, type, attribute, strategy or card series, plus your own decks, favourites, search, filters, grid or list view, main/extra/side deck, monster/spell/trap counts, owned and missing cards, and boosters containing a missing card.
- **Game aids:** DP multiplier ×1/2/3/5/10 and "DP to maximum", friendship multiplier and "Friendship of all", "Missing cards ×3", "Lift the ban list", "All boosters on sale" and "Open booster packs instantly".
- **Saves and frontends:** export and import of Tag Force 3 saves as ZIP files from the emulator's main menu; start from Cocoon and other frontends, with "Exit" in the pause menu returning to the frontend.
- **Deck functions:** *Use deck* makes a recipe your current deck (the old deck is saved to a free recipe slot first); *Missing cards* shows needed, owned and missing copies and adds exactly the missing copies of a card or a whole deck.
- **Languages:** cards, deck recipes and all lower-screen texts in English, German, French, Italian or Spanish, following the game's own language automatically or set by hand.
- **Updates:** built-in updater under Settings → System installs newer releases after checking them.

## Supported games

- Yu-Gi-Oh! GX Tag Force 3 (Europe, `ULES01183`, disc version 1.02) — the only supported game.
- The mod checks game ID, disc version and a fingerprint of the disc's main program before it reads or patches anything. Other regions or versions are not recognised; the emulator then runs them like PPSSPP-Duo.
- You need your own disc image (ISO or CSO) of the game, dumped from a disc you own. This project does not provide, link to or help obtain game files.
