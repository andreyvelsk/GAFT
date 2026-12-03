---
title: "OmoriDS"
description: "OMORI running natively on Android for the AYN Thor's two screens, with the game on top and a live menu on the bottom."
date: "2026-12-03 07:33"
slug: "omorids"
category: "game"
tags:
  - rpg
  - android
  - dual screen
  - steam
  - touch controls
generated: "ai"
media:
  - type: "image"
    url: "/content/omorids/preview.webp"
  - type: "image"
    url: "/content/omorids/screenshot-2.webp"
  - type: "image"
    url: "/content/omorids/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1yay6m9/omorids_omori_running_natively_on_the_ayn_thor/"
project_page: "https://github.com/Plus-Cloud/OmoriDS"
---

## Description

OmoriDS runs OMORI natively on Android — no Wine, no emulation — and is built for both screens of the AYN Thor. The game plays on the top screen in 16:9, pixel-perfect 2x on the Thor, with R2/L2 camera zoom. The bottom screen is a live menu while you play: party hearts/juice, a live map of your room, snacks/toys/skills/gear (tap an item, tap a friend), and the battle buttons under your thumbs. Copy your OMORI folder over from your PC, or log into Steam and download it right on the Thor. It lands in Internal storage/OmoriDS so your saves and mods are easy to get to. Steam achievements come with Steam-styled popups, plus a full list on both screens. The app updates itself and has a Report a bug button.

Heads up:
- Only tested on the AYN Thor; it's version 1.0.
- Uses JavaSteam (an unofficial open source Steam library). While logged in, your profile shows you playing OMORI; Steam needs that for achievements.
- Asks for "All files access" only so the game can live in a folder you can see. Say no and it keeps it hidden in the app.
- You need to own OMORI on Steam. No game files are included. Fan-made, not affiliated with OMOCAT.

## Features

- **Native, not emulated.** OMORI runs directly on Android with no Windows layer or container, so it starts fast and runs smooth. It plays with the Thor's built-in controller, just like on PC.
- **Top screen: the game.**
  - Pixel-perfect scaling: at 1080p every game pixel is exactly 2×2 screen pixels, so the image is sharp with no blur or uneven pixels.
  - Camera zoom: press R2 to zoom in while exploring and L2 to zoom back out (1×, 1.25× or 1.5×). It follows you, never shows past the edge of the map, and text boxes and menus stay normal size. Cutscenes take over the camera when they need to.
  - Touch controls: tap somewhere to walk there, tap next to something to interact, tap to move text along and pick things in menus, and in battle tap an enemy to target it then tap again to confirm.
  - Widescreen built in: the whole game plays in 16:9 (960×540, exactly 2× on the Thor's screen), with menus, battles and cutscenes adjusted to fit. Switch back to the original 4:3 any time from the bottom-screen settings.
- **Bottom screen: a live menu.**
  - Party: everyone's portrait, level, HEART and JUICE, updating as you play.
  - Map: the room you're in, with you and your friends on it, live. Pinch to zoom, drag to look around, LOCK ON to snap back to you, and tap to make it full-screen.
  - Bag: snacks, toys and key items. Tap something to read about it, then tap a friend to use it on them.
  - Skills and equipment: swap skills and gear by touch any time; healing skills work outside of battle too.
  - Battles: the battle menu moves to the bottom screen — ATTACK, SKILL, SNACK, TOY and targets. Tap once to see what something does, tap again to use it. The energy bar shows there too.
  - Settings (hold the gear): sounds, bigger text, party at the top or bottom, battle menu on the top or bottom screen, widescreen/4:3, and QUIT TO LAUNCHER.
- **Bring your own game.** Copy in your OMORI folder from your PC, or download OMORI with Steam inside the app.
- **Steam achievements (optional).** Sign in to Steam and your achievements unlock on your Steam account, with a Steam-style pop-up when you get one. The ones you earned before signing in sync too. Browse all of them, with icons, in the launcher or on the bottom screen.
- **In-app updates.** The app tells you when a new version is out and installs it for you.
- **Mods.** Turn plugin-based OneLoader mods on or off from the launcher.

## Requirements

- An AYN Thor (other Android 10+ dual-screen devices may work, but aren't tested)
- OMORI on Steam (the PC version)
- About 2.5 GB of free space
- An internet connection once, the first time you set it up. After that you can play offline.

## Setup guide

1. Download the latest OmoriDS APK from the [latest release](https://github.com/Plus-Cloud/OmoriDS/releases/latest).
2. Open it on your Thor and allow installing from your browser or file manager if Android asks.
3. Open OmoriDS.

The app updates itself: when a new version is out, it tells you on launch. If it ever can't update itself, download the latest APK from the [latest release](https://github.com/Plus-Cloud/OmoriDS/releases/latest) and install it over the old one. Your game files and saves stay.

**First-time setup** — when you first open the app, it asks where to get OMORI from.

Option A: Use your OMORI folder
- On your PC, find OMORI in Steam: right-click OMORI → Manage → Browse local files.
- Copy that whole folder (the one with OMORI.exe and www in it) onto your Thor, for example into Download.
- In the app, choose USE MY OMORI FOLDER → CHOOSE FOLDER and pick it.

Option B: Download with Steam (inside the app)
- You need Wi-Fi, the Steam account that owns OMORI, and about 2.5 GB of free space. Plug your Thor in if the battery is low.
- On the WELCOME screen, pick DOWNLOAD WITH STEAM.
- Sign in to Steam with one of these:
  - SCAN QR CODE: a QR code shows up on the Thor; in the Steam app on your phone, tap the Steam Guard shield, then Scan a QR code, point your phone at the Thor's screen and tap Approve. If the code expires, press NEW CODE and scan again.
  - USERNAME & PASSWORD: type your Steam account name and password, press SIGN IN, and enter the Steam Guard code if asked.
- The app checks that your account owns OMORI and that there's enough space, then shows the download size. Press DOWNLOAD (about 1.75 GB). You can leave the app or turn the screen off; it keeps going in the background. Press PAUSE to stop and CONTINUE to resume.
- When the download finishes, the app checks every file against Steam's file list and re-downloads any bad file automatically.
- The app finishes by connecting to Steam once to unlock the game files. You don't need a Steam account for that, just internet. Then press PLAY.
