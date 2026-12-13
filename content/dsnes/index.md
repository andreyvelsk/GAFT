---
title: "DSnes"
description: "A free, open-source second-screen companion that shows live game info on the AYN Thor's bottom screen while you play SNES games."
date: "2026-12-13 09:59"
slug: "dsnes"
category: "companion"
tags:
  - snes
  - retro
  - hud
  - maps
  - donkey kong
generated: "ai"
media:
  - type: "image"
    url: "/content/dsnes/preview.webp"
  - type: "image"
    url: "/content/dsnes/screenshot-2.webp"
  - type: "image"
    url: "/content/dsnes/screenshot-3.webp"
source: "https://www.reddit.com/r/AynThor/comments/1yihlei/dsnes_a_free_app_that_turns_the_consoles_bottom/"
project_page: "https://github.com/zhelon/DSnes"
---

## Description

DSnes is a free, open-source second-screen companion for SNES games on dual-screen Android handhelds like the AYN Thor. The game runs on the top screen while DSnes reads the game's memory live and fills the bottom screen with information the game never had room for: a full-pitch radar for football, a live course radar with your place and item for Super Mario Kart, party, inventory and battle HP for Super Mario RPG, the explored map, items and bosses for Super Metroid, KONG letters, DK Coins and bonus rooms for Donkey Kong Country, your RetroAchievements, and more.

It is built for the AYN Thor, which has a 1920×1080 AMOLED on top and a 1080×1240 AMOLED below. Other Android devices with a second display should work too. DSnes is free, open source (GPLv3), with no ads and no tracking.

## Features

- Live bottom-screen panels for supported games, drawn from the game's RAM. They are clean and readable, and no sprites cover them.
- Two ways to play: the built-in emulator (bsnes) or RetroArch, which DSnes talks to over its network commands.
- Fast-forward: hold R2 in the built-in emulator to play at double speed.
- Advanced view for split-screen games (Super Mario Kart): the top screen shows only the race, without the game's HUD, and the bottom screen shows the rest.
- Panel screen choice: put the panel on any display, for devices whose main display is the lower one, such as the AYANEO Pocket DS.
- Game library with box art, search, a "compatible only" filter, renaming, and a core choice per game. It also marks soft patches and MSU-1 packs.
- RetroAchievements tab on the bottom screen, showing your progress in the running game.
- Controller setup: test every button and remap it for DSnes and its built-in emulator.
- Dark and light themes in English, Español, Français and Português.
- Update notice when a new release is published.
- Developer tools for finding RAM addresses: a hex viewer, a RAM search and pinned values.

## Supported games

- Super Mario RPG: three pages — the party (coins, Frog Coins, flowers, and each member's level, HP, EXP, stats and gear); the inventory in a grid colour-coded by effect, plus key items; and unequipped equipment with who can wear each piece. Hold an item or a piece of gear to see what it does. In battle: party and enemy HP with sprites, status effects, fallen allies, enemy stats, drops, coins and flowers left. With the built-in emulator, tap a recovery item to use it outside battle. Sprites are read from your own ROM.
- Super Mario Kart: a live radar of the course with every kart, your place with the item you hold, lap, coins and race time, and the standings. In the built-in emulator, the advanced view moves the game's HUD from the top screen to this panel.
- Super Metroid: three pages — the explored map of the current area with Samus' position and a compact HUD (energy tanks, reserve, ammo, area, time); item % and every item and beam, found, switched off or missing; bosses and mini-bosses.
- International Superstar Soccer Deluxe: scoreboard with the game's own flags, clock, and a radar with all 22 players and the ball.
- Donkey Kong Country 2: progress per world and level — bonus barrels, DK Coins, KONG letters, Kremkoins, Banana Coins and lives.
- Donkey Kong Country 3: progress per world and level — bonus rooms, DK Coins, KONG letters, Bear Coins, Banana Birds and lives.
- Donkey Kong Country: progress per world and level — bonus rooms, KONG letters, animal tokens and lives.

Want another game? Use Settings → Request a game in the app, or open an issue on the project's GitHub.

## Setup guide

1. Download the latest APK from the Releases page and install it.
2. Open DSnes and allow "Display over other apps". The bottom screen needs this.
3. Choose your ROM folder (.sfc, .smc or .zip) and tap a game. A green star marks games that have a bottom-screen panel.

DSnes does not include games. Use dumps of cartridges you own.

Playing in RetroArch instead:
- Turn on Settings → Network → Network Commands in RetroArch (port 55355).
- Choose RetroArch as the emulator in DSnes → Settings → Emulator. The snes9x and bsnes cores both work.

RetroAchievements:
- Sign in to RetroAchievements inside RetroArch, which is what awards the achievements.
- In DSnes → Settings → RetroAchievements, enter your username and your web API key (retroachievements.org → Settings → Keys). DSnes never asks for your password. The key stays on the device, encrypted with the Android Keystore.
