---
title: "WalkThor"
description: "A free, open-source dual-screen home screen and game frontend for the AYN Thor, with emulator updates, controllers, shortcuts and in-game guides built in."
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

WalkThor is a free, open-source dual-screen home screen and game frontend for the AYN Thor. Your games sit on the bottom screen as a cloud of bubbles, ringed by system; the top screen shows the one you're on, with its hero picture and logo. Press A and the game starts in its emulator on the top screen, while the bottom screen keeps your guide, a live minimap, your controls and stats a tap away. It can also screenshot the top screen and show what's said in your game as live captions on the bottom screen.

WalkThor is an independent, unofficial project, not affiliated with or endorsed by AYN, any emulator's developers or any game publisher. It comes with no games, BIOS files or guides: everything it shows comes from your own files, and guides belong to their authors. It is free and open source, with no accounts, ads or analytics. It goes online only to check for updates, to download pictures you ask for, and to download the speech model for Captions; everything else stays on your device. It uses accessibility access for button shortcuts, the drawer during a game, knowing when a game is running, the performance overlay and the keyboard; it never reads your screen or what you type. Captions need Android's "record audio" permission, which Android requires for capturing another app's sound; the microphone is never used.

## Features

- **A frontend and home screen** — make WalkThor your home screen and your games sit on the bottom screen as a cloud of bubbles, spiralling out from the game you're on, each ringed in its system's colour and label. Flick through with a touch, or use the D-pad. The top screen shows the highlighted game: its hero picture with the logo in the middle, its system, when you last played and for how long, and whether it has a guide. Press A and the game starts in its emulator on the top screen.
- **Starts games in 100+ emulators** — WalkThor's own tested launchers (Eden, Dolphin, ARMSX2, GameNative, PokeDaisy) come first, then every Android emulator ES-DE knows how to start, from its published launch rules: standalone emulators and RetroArch with each of its cores. Choose the emulator per system, or per game. Well over 100 systems are supported, using ES-DE's folder names.
- **Shortcuts from emulators** — when WalkThor is your home screen, an emulator's *Add to home screen* adds the game to your games, and a game that only starts that way (Banana Native's, say) starts from its shortcut.
- **Pictures** — from your own art folder (any layout, ES-DE and Cocoon included), downloaded from SteamGridDB (with your free key), ScreenScraper, the libretro thumbnails, or picked by you, per game. *Download missing pictures* fills in the rest.
- **Hide, favourite, search and play time** — hide games you don't want to see, mark favourites, search, and see play time for every game.
- **Background music** — WalkThor's own soft lo-fi tracks, or a folder of yours, while you choose. It fades out when a game starts. Soft sounds as you move, too (both can be switched off).
- **Updates tab** — every emulator you have, its installed version, the newest release and what's new. One tap downloads the update and hands it to Android's installer. It follows GitHub releases plus emulators that publish on their own sites, and you can add a release page for anything it doesn't know.
- **Controllers tab** — pair Bluetooth controllers without leaving WalkThor. A paired controller (or a pair of Joy-Cons) can join the Thor's own controller, so every emulator already set up for the Thor just works with it. No second player, nothing to remap, and its Home button acts as the Thor's Back. This uses the system helper built into the Thor's firmware, so it needs the Thor's *Force SELinux* setting off.
- **Shortcuts tab** — Back plus a button, the AYN button's press, double press and hold, and Back pressed twice, all working in every game: open the drawer, sleep (Back + Select by default), screenshot, save the last seconds of play, brightness, volume, performance and fan modes, close all apps and more.
- **Guides that open themselves** — add a PDF or TXT walkthrough and WalkThor opens it to the game you just launched, right where you left off. Search the whole guide, zoom in, and read single page or two-page spread.
- **Multi view** — up to four panels on screen at once: any mix of guide, Mirror, face buttons, stats and your apps. Tap a panel to open that tab; press and hold a panel and drag it to rearrange them.
- **Shots** — screenshot the whole top screen, or just the part you frame (a map or a puzzle), without leaving your game. Screenshots are saved to your gallery.
- **Captions** — shows what's said in your game as text on the bottom screen, so you can play with the sound all the way down. It captures the game's own sound (never the microphone) and recognises speech on the device; after a one-time 40 MB model download it works offline.
- **Mirror** — show part of the top screen, like a minimap or HUD, live on the bottom screen. Pick up to four areas per game, switch between them or see them all side by side, and WalkThor remembers them.
- **Controls** — the four face buttons labelled the way the game's own system labels them (shapes, or letters with A at the bottom or on the right), picked automatically from the emulator, each where its Thor button sits and lighting up as you press it.
- **Stats** — live FPS with a one-minute graph, power draw and time left, heat, memory and CPU speed. It learns how much power each game uses and tells you how long that game usually lasts on a full charge.
- **Performance overlay** — frame rate with a graph, CPU and GPU heat and load, battery draw and RAM, in a corner of either screen.
- **Apps** — every app as a cloud too. Open one on the top or bottom screen, or always the same one, while your game keeps running.
- **Keeps your game at full speed** — while a game runs, WalkThor never takes Android's top-app priority from it, and after WalkThor opens it hands priority back with one tap on the top edge of the game's screen.
- **Comes back if a heavy game pushes it out** — if Android closes WalkThor while a demanding game loads, it reopens on the bottom screen right away and hands the game its priority back.
- **Animated book** — pages turn in 3D around the spine; single page or two-page spread, with adjustable text size. PDFs default to a two-page spread; TXT guides to a single wide page sized to 80 columns so GameFAQs-style ASCII tables stay aligned.
- **Reading lens and magnifier** — zoom a page to full width up to 500% with − / +, pinch or double-tap, or press and hold on a page for a magnifier loupe.
- **Search** — results as you type, a list of every matching page with snippets, ▲/▼ to step through matches, and highlights on the page (PDFs included).
- **Swipe down to open** — swipe from the top edge of the bottom screen to bring WalkThor up or put it away.
- **OLED-friendly** — true black, auto-dim after the time you choose to the darkness you choose, and a status bar with the time, battery and how long you've been playing.
- **Controller support** — L1/R1 (or D-pad left/right) turn pages, in the book and in the lens.
- **Remembers your place** in every guide, with a page scrubber for big jumps.

## Setup guide

Download `app-release.apk` from the [latest release](https://github.com/nerf-herder-29/WalkThor/releases/latest) and sideload it (allow "Install unknown apps" for your browser or file manager). To get updates automatically, add the repository to Obtainium, or use WalkThor's own Updates tab.

1. Install the APK from the latest release.
2. Allow accessibility access when WalkThor asks. Button shortcuts, the drawer during a game, knowing when a game is running, the performance overlay and the keyboard all run through it. WalkThor explains what it does first, then Android asks you to switch it on.
3. Make WalkThor your home screen: Android's Settings › Apps › Default apps › Home app › WalkThor. Then the Home button takes you to your games, games start on the top screen with WalkThor below, and apps can add their game shortcuts to WalkThor.
4. Link your ROMs folder (Settings › Library): the folder with one folder per system, named the way ES-DE names them (`gba`, `psx`, `ps2`, `n3ds`, `c64` and so on). WalkThor reads only the names, to list your games.
5. Link your art folder (optional, Settings › Artwork): covers, backgrounds and logos you already have, such as ES-DE's or Cocoon's. *Download missing pictures* fills in the rest, and you can pick your own picture for any game.
6. Check your emulators (Settings › Emulators › Starting games): for each system, every emulator you have that WalkThor can start, and which one it uses.
7. Add guides (optional): press X on a game and choose *Add a guide*, or *Open with* / *Share* a PDF or TXT.

Every step is also in the app under Settings › About → *How to set up WalkThor*, with a tick for each step that's done.

**Controls** — everything in WalkThor, Settings and every pop-up included, works with the controller:
- D-pad or left stick: move between games.
- Right stick: look around the cloud without leaving your game.
- A: play.
- Y: its guide.
- X: options — favourite, hide, pictures, guide, and *Start it in…* to pick an emulator for that game.
- L2 / R2: the previous or next game in the same letter or system (hold to keep going).
- L3: arrange the cloud — A to Z or by system.
- R3: next letter or system, round and round.
- L1 / R1: change tab — Games, Apps, Updates, Controllers, then Settings.
- Select: search (B clears it).
- Back + Select: put the Thor to sleep.

## Known issues

- Scanned PDFs without a text layer display fine but can't be searched (no OCR).
- Password-protected PDFs aren't supported.
- Matches that span a page break in TXT guides aren't found.
- Joy-Cons pass on their buttons and sticks; Capture, motion and rumble aren't passed on yet.
