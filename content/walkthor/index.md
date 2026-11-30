---
title: "WalkThor"
description: "A free, open-source dual-screen home screen and game frontend for the AYN Thor, with guides, emulator updates, controllers and shortcuts built in."
date: "2026-10-27 07:40"
slug: "walkthor"
category: "app"
tags:
  - walkthor
  - launcher
  - guides
  - controller
generated: "ai"
media:
  - type: "image"
    url: "/content/walkthor/preview.webp"
  - type: "image"
    url: "/content/walkthor/screenshot-2.webp"
  - type: "image"
    url: "/content/walkthor/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1y7pbfe/walkthor_20_now_a_full_dualscreen_frontend_for/"
project_page: "https://github.com/nerf-herder-29/WalkThor"
---

## Description

WalkThor is a free, open-source dual-screen home screen and game frontend for the AYN Thor. Your games sit on the bottom screen as a cloud of bubbles; the top screen shows the one you're on, with its picture and logo. Press A and it starts in its emulator on the top screen, while the bottom screen keeps your guide, a live minimap, your controls and stats a tap away.

The things you'd normally juggle other apps for are built in: an Updates tab that tracks every emulator's releases, a Controllers tab for pairing controllers and using Joy-Cons as the Thor's own controls, and a Shortcuts tab for the AYN button and Back combinations. It starts games in 100+ emulators using ES-DE's published launch rules (standalone emulators and RetroArch cores), chosen per system or per game. It can also screenshot the top screen and show what's said in your game as live captions on the bottom screen.

WalkThor is an independent, unofficial project, not affiliated with or endorsed by AYN, any emulator's developers, or any game publisher. It doesn't include any games, ROMs, BIOS files or guides; you add your own, and guides belong to their authors. It only goes online to check for updates, to download pictures you ask for, and to download the speech model for Captions; everything else stays on your device. It uses accessibility access for button shortcuts, the drawer during a game, knowing when a game is running, the performance overlay and the keyboard; it never reads your screen or what you type. Captions need Android's "record audio" permission, which Android requires for capturing another app's sound; the microphone is never used.

## Features

**Your games**

- A cloud of bubbles on the bottom screen, spiralling out from the game you're on, each ringed in its system's colour and label. Flick through with a touch, or use the D-pad; it floats gently and ripples when a game starts.
- The top screen shows the highlighted game: its hero picture with the logo in the middle, its system, when you last played and for how long, and whether it has a guide. Rest on a game and its box comes up in 3D next to its description; press A and the disc spins up, or the cartridge drops into its slot, before the game opens.
- Starts games in 100+ emulators: WalkThor's own tested launchers (Eden, Dolphin, ARMSX2, GameNative, PokeDaisy) come first, then every Android emulator ES-DE knows how to start, from its published launch rules — standalone emulators and RetroArch with each of its cores. Choose the emulator per system, or per game.
- Well over 100 systems, using ES-DE's folder names.
- Pictures from your own art folder (any layout, ES-DE and Cocoon included), downloaded from SteamGridDB (with your free key), ScreenScraper, the libretro thumbnails, or picked by you, per game. Descriptions come from ScreenScraper, and from Steam for PC games.
- Hide games you don't want to see, favourites, search, and play time for every game.
- Background music: WalkThor's own soft lo-fi tracks, or a folder of yours, while you choose. It fades out when a game starts.
- Shortcuts from emulators: when WalkThor is your home screen, an emulator's "Add to home screen" adds the game to your games.
- Everything in WalkThor, Settings and every pop-up included, works with the controller: a ring in your accent colour shows where you are, and A picks.

**While you play**

- The bottom screen goes black during a game (tap it to wake it), unless the game uses both screens or you set the drawer to open when a game starts.
- Home shows the game you started: its picture and logo, its system and emulator, and how long you've been playing. Swipe up for your apps.
- Tabs above Home: Guide (opens on that game's guide), Mirror (part of the top screen, like a minimap, live on the bottom screen), Controls (performance mode, fan mode, button layout and the face buttons as the game's system labels them), Stats (frame rate, battery draw and time left, heat, memory), Shots (screenshots and clips), Captions (what's said in the game, as text, recognised on the device), Light & Sound and Apps. Multi shows several at once.
- Button shortcuts (Settings › Shortcuts): the AYN button's press, double press and hold, Back pressed twice, and Back held with a D-pad direction, L1, R1, L2, R2 or Select. Open the drawer, dim or turn off the bottom screen, close all apps, screenshot, save the last seconds of play, performance overlay, stick lights, sleep, brightness, volume, performance and fan modes, and more.
- Performance overlay: frame rate with a graph, CPU and GPU heat and load, battery draw and RAM, in a corner of either screen.
- Keeps your game at full speed: WalkThor never takes Android's top-app priority from the game, and comes back by itself if a heavy game makes Android close it.
- Keep big games loaded (Settings › Screen › Games, on by default): while a game plays, WalkThor clears Android's spare file cache before memory runs out, so heavy games (PC games, Switch, PS2) aren't closed by Android's memory killer. It uses AYN's own system helper and needs Force SELinux off, as the Thor ships.
- OLED-friendly: true black, auto-dim after the time you choose to the darkness you choose, and a status bar with the time, battery and how long you've been playing.
- Swipe down from the top edge of the bottom screen to bring the drawer up or put it away.

**Apps, Updates and Controllers**

- Apps: every app as a cloud too. Open one on the top or bottom screen, or always the same one.
- Updates: each emulator's installed version, the newest release and what's new, and an Update button that downloads it and hands it to Android's installer. WalkThor knows where many emulators publish their releases (GitHub, Dolphin's and PokeDaisy's own sites); for others, paste the release page once.
- Controllers: pair controllers without leaving WalkThor, see which controller a press came from, and use a pair of Joy-Cons as the Thor's own controls. They join by themselves when both connect, so every emulator already set up for the Thor just works with them, with Home as the Thor's Back button and adjustable stick sensitivity. Any other Bluetooth or USB controller can join the same way, with its face buttons by letter or by position. This uses the system helper built into the Thor's firmware, so it needs the Thor's Force SELinux setting off.

**Guides**

- PDF and TXT guides with a 3D page turn, single page or two-page spread, a zoomable reading lens, a magnifier, search with highlights, and your place remembered in each. TXT guides are laid out at 80 columns, so ASCII tables line up.
- Guides are matched to your games by title, and copied into WalkThor so the originals can be moved or deleted.
- L1/R1 (or D-pad left/right) turn pages, in the book and in the lens.

## Setup guide

Download `app-release.apk` from the [latest release](https://github.com/nerf-herder-29/WalkThor/releases/latest) and sideload it (allow "Install unknown apps" for your browser or file manager). To get updates automatically, add the repository to Obtainium, or use WalkThor's own Updates tab.

- Install the APK from the latest release.
- Allow accessibility access when WalkThor asks. Button shortcuts, the drawer during a game, knowing when a game is running, the performance overlay and the keyboard all run through it. WalkThor explains what it does first, then Android asks you to switch it on.
- Make WalkThor your home screen: Android's Settings › Apps › Default apps › Home app › WalkThor. Then the Home button takes you to your games, games start on the top screen with WalkThor below, and apps can add their game shortcuts to WalkThor.
- Link your ROMs folder (Settings › Library): the folder with one folder per system, named the way ES-DE names them (`gba`, `psx`, `ps2`, `n3ds`, `c64` and so on). WalkThor reads only the names, to list your games.
- Link your art folder (optional, Settings › Artwork): covers, backgrounds and logos you already have, such as ES-DE's or Cocoon's. *Download missing pictures* fills in the rest, and you can pick your own picture for any game.
- Check your emulators (Settings › Emulators › Starting games): for each system, every emulator you have that WalkThor can start, and which one it uses.
- Add guides (optional): press X on a game and choose *Add a guide*, or *Open with* / *Share* a PDF or TXT.

For Captions, allow the "record audio" permission when asked. Android requires it for capturing another app's sound; the microphone is never used.

Every step is also in the app under Settings › About → *How to set up WalkThor*, with a tick for each step that's done.

## Known issues

- Scanned PDFs without a text layer display fine but can't be searched (no OCR).
- Password-protected PDFs aren't supported.
- Matches that span a page break in TXT guides aren't found.
- Joy-Cons pass on their buttons and sticks; Capture, motion and rumble aren't passed on yet.
