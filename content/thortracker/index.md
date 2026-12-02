---
title: "ThorTracker"
description: "A controller-first chiptune tracker for the Thor that composes music, designs instruments and exports for classic sound systems."
date: "2026-12-01 06:24"
slug: "thortracker"
category: "app"
tags:
  - music
  - controller
  - touch controls
  - android
  - retro
generated: "ai"
media: []
source: "https://www.reddit.com/r/AynThor/comments/1y9ug8h/thortracker_a_dualscreen_chiptune_tracker_for_the/"
project_page: "https://github.com/esko997/thortracker"
---

## Description

ThorTracker is a controller-first chiptune and synth tracker for Android, Steam Deck / Linux and Brick Hammer (NextUI). You can write patterns, shape instruments, arrange songs and export music for classic consoles, computers or the built-in Studio suite. It was originally started to make music for Game Boy Color games on the Thor, and it can export directly to .uge. Dual-screen / Thor support is a first-class citizen, though it should work on most other Android handhelds.

## Features

- Dual-screen / Thor support as a first-class citizen (works on most other Android handhelds)
- Steam Deck support
- Brick Hammer NextUI Pak support
- Microtuning / .scl support (implementation varies depending on chip target/platform)
- Support for 25+ emulated platform chips, including C64, NES, Mega Drive and more
- Direct WAV rendering/export plus chip/backend-specific portable exports
- Hardware-accurate sound systems: Game Boy, NES + expansions, C64 SID, Yamaha FM, Mega Drive, Sega PSG, AY/YM computers, wavetable systems and GBA/Maxmod (8 sample voices + .xm)
- Built-in Studio: Mono, Sampler/Slicer, FM, Drums, Wavetable, Pluck and Modular instruments with per-track insert pedals, shared sends, pattern automation and Android USB MIDI (beta)
- Software instrument mode
- MIDI mode (Beta, Android only)
- Controller-first UI, also works on touchscreens (Android)
- One screen or two: pair views on dual-screen Android handhelds (Pattern + Keyboard / Instrument), or switch views on a single screen via the L2+R2 Views menu
- Scales and microtuning: pattern scale guides, Sketch, 500 built-in tunings and Scala .scl import
- Editable projects and exports: .thor projects, offline WAV renders and native system exports
- FOSS (GPL3+)

## Requirements

- Android 8+ (arm64-v8a / x86_64)
- Steam Deck / x86_64 Linux
- Brick Hammer / NextUI (tg5040)
- MIDI mode is currently beta and Android-only

## Setup guide

Download the latest release from the [Releases page](https://github.com/esko997/thortracker/releases/latest).

- Android 8+: sideload the `thor-tracker-<version>.apk`.
- Steam Deck / x86_64 Linux: `chmod +x thor-tracker-<version>-x86_64.AppImage` and run it (or add it to Steam).
- Brick Hammer / NextUI (tg5040): extract `thor-tracker-<version>-brick-nextui.zip` at the SD-card root and launch from **Tools**. (The Pak Store `ThorTracker.pak.zip` extracts inside `Tools/tg5040/ThorTracker.pak/`.)

Fresh installs open a playable demo: press **Start** to listen, tap **L2+R2** for **Views**. See the [user guide](https://esko997.github.io/thortracker/getting-started/) for a first session.
