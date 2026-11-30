---
title: "ZomboidDS"
description: "Dual-screen companion app for Project Zomboid (Build 42) via Zomdroid: the game on the top screen, inventory, crafting, status, map and vehicle controls on the Thor's bottom screen."
date: "2026-09-26 09:47"
slug: "zomboidds"
category: "companion"
tags:
  - project zomboid
  - survival
  - map
generated: "ai"
media:
  - type: "image"
    url: "/content/zomboidds/preview.webp"
  - type: "image"
    url: "/content/zomboidds/screenshot-2.webp"
  - type: "image"
    url: "/content/zomboidds/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1y7ppiw/zomboidds_a_dualscreen_mod_for_android_version/"
project_page: "https://github.com/Space001000/ZomboidDS"
---

## Description

ZomboidDS is a Nintendo DS-style dual-screen setup for Project Zomboid on dual-screen Android devices like the AYN Thor or a foldable phone. The game runs on the top screen through Zomdroid, while the ZomboidDS Companion app runs on the bottom screen and renders everything in the game's own art — icons are read from the player's own installation on the device, no game files are shipped.

The bottom screen has these panels:

- **Map** — the game's minimap on the bottom screen. It follows you (or your car), only shows what you've explored, and can show your own map symbols and notes. It sits next to the Here tab or on its own tab, and only shows on saves that allow the minimap unless you tick "Map on every save" in the mod options.
- **Inventory** — your bags and every container around you, with the game's icons; move items with a tap or by dragging, and use them through the game's own item menu (read, eat, apply, craft, ...). A side-by-side layout and multi-select are available: hold an item for half a second, or hold empty space and drag to draw a selection box over several, then move them all at once. The View button offers a Large size for item tiles, and the container layout and grid/list options live there too. Tap an item and switch to Details to see its condition, sharpness, damage, food values, ammo and so on.
- **Here** — its own tab with what you can do where you stand, one card per object (fridge, sink, door, ...). In a car it turns into the vehicle view with the car's own menu as big buttons.
- **Devices** — TVs, radios, walkie-talkies and CD players on the bottom screen: power, volume, channels, tuning to any frequency, and tapes, CDs and batteries put in with a tap.
- **Deck** — the game's speed buttons, the time and your alarm, plus commands you pick yourself (zoom, search mode, flashlight, map, sit, shout, drop bag, ...). Weapons shows your hotbar, so you can switch weapons with one tap.
- **Status** — the game's moodles, your body with its injuries, and the game's treatments. Info shows your profession, traits, weight, kills and survival time, and lets you change your hair and beard. Skills lists every skill with its level and XP, and tapping one shows its multiplier. Core temperature is shown here too; when you're cold, hot or wet it also shows insulation, wind resistance and wetness, and tapping it shows the coldest body parts.
- **Craft** — the recipes you can make with what's in reach, what each needs, and crafting them.
- **Build** — the build menu (Craft ▾ → Build); pick something, then place it on the top screen with the controller.
- **Tailor** — your clothes with their holes and patches (Craft ▾ → Tailor), with an Inspect view to patch them part by part.
- **Vehicle** — while you drive, speed, engine and fuel with the car's controls.

Craft and Build have a search box with a keyboard on the bottom screen. An item's main uses (eat, drink, wear, read, bandage, reload, ...) are buttons now, taken from the game's own menu. Holding an item while scrolling no longer accidentally selects it; to draw a selection box, hold empty space first, then drag. In version 1.7.0, swiping in from the side of the bottom screen no longer sends the game to the background, and items from mods show their icons.

Because everything is driven by the game's own data, most mods should stay compatible. The mod's bridge listens only on 127.0.0.1 (loopback), so nothing on the network can reach it; the app has no analytics and no accounts. Its only network use is checking GitHub for app updates and downloading ZombieBuddy when you ask. On the Thor, the companion app launches on the bottom screen (display 4).

ZomboidDS is an unofficial mod, not affiliated with or endorsed by The Indie Stone. It requires your own copy of Project Zomboid (Build 42) running in Zomdroid — no game data is included. It builds on ZombieBuddy (MIT) as the Java mod loader. Licensed under GPLv3.

## Setup guide

- Install Zomdroid and set up your own copy of Project Zomboid (Build 42) in it.
- Download `ZomboidDS-<version>.apk` from the [latest release](https://github.com/Space001000/ZomboidDS/releases/latest) and install it.
- Open ZomboidDS and follow the setup checklist (each step turns ✓ when done). It installs the mod for you through Android's folder picker (no storage permission needed), downloads ZombieBuddy from its GitHub releases (2.3.4, verified against built-in SHA-256 hashes), and checks the prerequisites.
- Grant access to Zomdroid's folder (tap Use this folder, then Allow).
- In the checklist, download ZombieBuddy, open Zomdroid's menu (☰, top left) → Optimization → ZombieBuddy, and install the `ZombieBuddy-…-full.zip` from your Downloads.
- Install the ZomboidDS mod and enable it for new games.
- Project Zomboid Build 42.21 needs ZombieBuddy 2.3.4 or newer (2.3.3 cannot load Java mods there); the app downloads 2.3.4 and the checklist offers Update when you have an older one.
- Launch the game in Zomdroid on the top screen and the companion app on the bottom screen. If you open the app on the top screen, it offers to move itself to the bottom one.
- The app updates itself from the setup screen and shows what's new after an update; the setup screen also has buttons to open Zomdroid and the user guide. A detailed user guide is included in the repository, covering launching both screens together with Cocoon, each tab, and troubleshooting.
