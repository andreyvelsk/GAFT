---
title: "WalkThor"
description: "A free, open-source game frontend and home screen for the AYN Thor that turns the bottom screen into a second screen with guides, mirrors, stats, captions, controllers and shortcuts."
date: "2026-10-27 07:40"
slug: "walkthor"
category: "app"
tags:
  - walkthor
  - launcher
  - guides
  - controller
  - shortcuts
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

WalkThor is a free, open-source Android app for the AYN Thor that is now a full dual-screen game frontend and home screen, as well as a companion for whatever you're playing. Your games sit on the bottom screen as a cloud of bubbles, each ringed by its system's colour and label; the top screen shows the game you're on, with its picture and logo and, when you rest on it, its box in 3D next to its description. Press A and the disc spins up or the cartridge drops into its slot, then the game starts in its emulator on the top screen while the bottom screen keeps your guide, a live minimap, stats, captions, controls, shortcuts and apps a tap away. It starts games in 100+ emulators using ES-DE's published launch rules (standalone emulators and RetroArch cores) and supports well over 100 systems using ES-DE's folder names. It can also work alongside Cocoon and ES-DE as a companion app for games started there.

WalkThor is an independent, unofficial project, not affiliated with or endorsed by AYN, Cocoon, ES-DE, ScreenScraper or SteamGridDB, or any emulator's developers. It doesn't include any games, ROMs or guides; you add your own, and everything it shows comes from your own files. It collects no data: no accounts, analytics or ads. It goes online only to check for updates, to download artwork you ask for, and to download the speech model for Captions. It uses accessibility access for button shortcuts, the drawer during a game, knowing when a game is running, the performance overlay and the keyboard; it never reads your screen or what you type. Captions need Android's “record audio” permission, which Android requires for capturing another app's sound; the microphone is never used.

## Features

- **Game frontend** — your games are a cloud of bubbles on the bottom screen, spiralling out from the game you're on and ringed in each system's colour and label. Flick through with touch or the D-pad/left stick, or look around with the right stick; L3 arranges the cloud A–Z or by system, R3 jumps to the next letter or system, L2/R2 step through games, and L1/R1 change tab: Games, Apps, Updates, Controllers, then Settings. The top screen shows the highlighted game with its hero picture, logo, system, last played and play time. Press A to play, Y for its guide, X for options (favourite, hide, pictures, guide, or *Start it in…* to pick an emulator), and Select to search. Favourite, hide or search your games, and play time is tracked for every game.
- **Library, artwork and music** — link a ROMs folder with one folder per system named the way ES-DE names them (`gba`, `psx`, `ps2`, `n3ds`, `c64` and so on); Windows games work from .pcgame, .steam and .steamappid files, and games with a guide are tagged. Covers, backgrounds, logos and marquees come from your own artwork folders (Cocoon's media folder or ES-DE's downloaded_media), from SteamGridDB (with a free key), ScreenScraper or libretro thumbnails, or you can pick your own per game; a long-press sets a game's pictures or hides it. For scraping, add a ScreenScraper account and/or a SteamGridDB API key. Background music uses WalkThor's own lo-fi tracks or a folder of yours and fades out when a game starts.
- **Emulators** — starts games in 100+ emulators using WalkThor's own tested launchers (Eden, Dolphin, ARMSX2, GameNative, PokeDaisy) first, then every Android emulator ES-DE knows from its published launch rules, including RetroArch cores. Choose the emulator per system or per game. When WalkThor is your home screen, an emulator's *Add to home screen* adds the game to your games, and games that only start from a shortcut still start.
- **Updates tab** — every emulator you have is listed with its installed version, the newest release and what's new; one tap downloads the update and hands it to Android's installer. It follows GitHub releases plus emulators that publish on their own sites (Dolphin's and PokeDaisy's own sites), and you can add a release page for anything it doesn't know.
- **Controllers tab** — pair Bluetooth controllers without leaving WalkThor. A pair of Joy-Cons can join by themselves as the Thor's own controls, so every emulator already set up for the Thor just works with them; Home acts as the Thor's Back and stick sensitivity is adjustable. Any other Bluetooth or USB controller can join the same way, with face buttons by letter or by position. This uses the Thor's system helper and needs the Thor's *Force SELinux* setting off.
- **Shortcuts tab** — Back plus a button, the AYN button's press, double press and hold, and Back pressed twice work in every game. They can open the drawer, dim or turn off the bottom screen, close all apps, screenshot, save the last seconds of play, show the performance overlay, control stick lights, sleep, brightness, volume, performance and fan modes, and more. Back + Select puts the Thor to sleep by default.
- **While you play** — the bottom screen goes black during a game unless the game uses both screens or you set the drawer to open. Home shows the game you started with its picture, logo, system, emulator and play time, and swiping up shows your apps. Switching tabs keeps your place in each, and Back returns to Home. Tabs above Home include Guide, Mirror, Controls, Stats, Shots, Captions, Light & Sound and Apps; Multi shows up to four panels at once — any mix of those tabs — and tap a panel to open that tab or press and hold and drag to rearrange.
- **Guide** — PDF and TXT walkthroughs with a 3D page turn, single page or two-page spread, adjustable text size, zoom up to 500%, a reading lens and magnifier, and search with highlights, results as you type and ▲/▼ to step through matches. TXT guides are laid out at 80 columns so GameFAQs-style ASCII tables stay aligned; PDFs default to a two-page spread. A game's guide opens by itself, your place is remembered with a page scrubber, and L1/R1 (or D-pad left/right) turn pages. Guides are matched to games by title and copied into WalkThor.
- **Mirror** — show part of the top screen, like a minimap or HUD, live on the bottom screen; pick up to four areas per game, switch between them or see them all side by side, and WalkThor remembers them.
- **Controls and face buttons** — the four face buttons labelled the way the game's system labels them (shapes or letters, with A at the bottom or on the right), picked automatically from the emulator and showing where each Thor button sits and lighting up as you press it. The Controls tab also sets performance mode, fan mode and button layout.
- **Stats and performance overlay** — live FPS with a one-minute graph, power draw and time left, heat, memory and CPU speed, and it learns how much power each game uses. An optional performance overlay shows frame rate with a graph, CPU and GPU heat and load, battery draw and RAM in a corner of either screen.
- **Shots** — screenshot the whole top screen or just the part you frame (a map or a puzzle), or save the last seconds of play; screenshots are saved to your gallery.
- **Captions** — shows what's said in your game as text on the bottom screen, so you can play with the sound down. It captures the game's own sound (never the microphone) and recognises speech on the device; after a one-time 40 MB model download it works offline.
- **Apps** — every app as a cloud on the bottom screen, openable on the top or bottom screen or always the same one; pin the ones you use most, and press and hold an app to open it on the top screen instead.
- **Performance** — WalkThor never takes Android's top-app priority from the game; it hands priority back with one tap and comes back by itself if a heavy game makes Android close it. It can also keep big games loaded (PC, Switch, PS2) by clearing Android's spare file cache before memory runs out, using AYN's own system helper; this needs *Force SELinux* off, as the Thor ships.
- **OLED-friendly and swipe drawer** — true black, auto-dim after the time you choose, a status bar with time, battery and how long you've been playing, and swipe down from the top edge of the bottom screen to bring WalkThor up or put it away. Everything, settings and pop-ups included, works with a controller: a ring in your accent colour shows where you are, and A picks.

## Setup guide

Download `app-release.apk` from the [latest release](https://github.com/nerf-herder-29/WalkThor/releases/latest) and sideload it (allow “Install unknown apps” for your browser or file manager). To get updates automatically, add the repository to [Obtainium](https://github.com/ImranR98/Obtainium), or use WalkThor's own Updates tab.

1. Install the APK from the latest release.
2. Make WalkThor your home screen: Android's Settings › Apps › Default apps › Home app › WalkThor. Then the Home button takes you to your games, games start on the top screen with WalkThor below, and apps can add their game shortcuts to WalkThor.
3. Allow accessibility access when WalkThor asks. Button shortcuts, the drawer during a game, knowing when a game is running, the performance overlay and the keyboard all run through it; WalkThor explains what it does first, then Android asks you to switch it on.
4. Link your ROMs folder (Settings › Library): the folder with one folder per system, named the way ES-DE names them (`gba`, `psx`, `ps2`, `n3ds`, `c64` and so on). WalkThor reads only the names, to list your games.
5. Link your art folder (optional, Settings › Artwork): covers, backgrounds and logos you already have, such as ES-DE's or Cocoon's. “Download missing pictures” fills in the rest, and you can pick your own picture for any game.
6. Check your emulators (Settings › Emulators › Starting games): for each system, every emulator you have that WalkThor can start, and which one it uses. Some emulators need permission to your ROMs folder set up inside the emulator first.
7. Add guides (optional): press X on a game and choose “Add a guide”, or *Open with* / *Share* a PDF or TXT.
8. For Captions, allow the “record audio” permission when asked. Android requires it for capturing another app's sound; the microphone is never used.

Every step is also in the app under Settings › About → “How to set up WalkThor”, with a tick for each step that's done.

## Known issues

- Scanned PDFs without a text layer display fine but can't be searched (no OCR).
- Password-protected PDFs aren't supported.
- Matches that span a page break in TXT guides aren't found.
- Joy-Cons pass on their buttons and sticks; Capture, motion and rumble aren't passed on yet.
