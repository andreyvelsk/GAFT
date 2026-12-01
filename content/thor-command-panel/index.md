---
title: "Thor Command Panel"
description: "A user-installable replacement for the AYN Thor's stock dual-screen assistant, rebuilt around themes and customization."
date: "2026-11-19 10:24"
slug: "thor-command-panel"
category: "tool"
tags:
  - customization
  - dashboard
  - system utility
generated: "ai"
media: []
source: "https://www.reddit.com/r/AynThor/comments/1y9m5lr/command_panel_0160_for_the_ayn_thor_clustertune/"
project_page: "https://github.com/BrianJr03/command-panel"
---

## Description

Thor Command Panel (TCP) is a user-installable replacement for the AYN Thor's stock Dual-Screen Assistant. It handles the essentials — screen modes, brightness, volume, quick-setting tiles and live hardware telemetry — then goes well past the original with themes, a Theme Studio for building your own looks, a companion settings app, and more. It ships 16 overlay themes (plus the stock look) that re-skin the whole panel live, fonts included. Version 0.16.0 adds System Shade (notifications and media on the bottom screen), a ClusterTune page, and an app dock.

## Features

- Everything the stock assistant does: a bottom-screen overlay answering the AYN hardware button, screen modes (dual, top-only, bottom-only with real screen blanking), brightness and volume for each screen, a 60/120 Hz toggle with a live FPS readout, quick-setting tiles, hardware telemetry (temperature, fan, CPU/GPU/power/RAM gauges), and Task and Settings dialogs.
- Theme Studio to mix parts from any look or build one from scratch (custom parts, shapes, colors, your own fonts) with a live preview, and to share looks as packs or follow GitHub theme repos for updates.
- 16 overlay themes — Aurora Glass, Tactical HUD, Terminal, Segment LCD, Comic Panel, Cockpit, Neon Arcade, Bloom, Jelly, Y2K Chrome, E-Ink, and more — each restyling cards, tiles, gauges, sliders and fonts.
- A companion settings app that is fully gamepad-navigable, with a guided tour of every section on first launch.
- Customizable tiles you can turn on or off and drag-and-drop to reorder.
- Arrange mode to long-press the overlay and drag-and-drop its cards into any layout.
- Replay Buffer, a rolling screen-capture buffer you can dump to an MP4 clip, capturing the top screen, the bottom screen, or both stacked into one video.
- System Shade: swipe right on the panel to see your notifications and what's playing on the bottom screen without leaving your game. Tap a notification to open it on the top screen, dismiss it with X, or Clear all; notifications you can't dismiss fold into an Ongoing row. A media card shows art with previous/play/next. Pick notifications, media or both, or turn it all off; private notifications stay hidden while the Thor is locked.
- ClusterTune: if you use ClusterTune, swipe left on the panel for a ClusterTune page with the live profile, CPU/GPU max limits (with a 10-second keep-or-revert safety net), Auto Tune's FPS, and per-game profiles. A panel tile cycles profiles. The page opens locked so swiping can't change a limit by accident.
- App dock: swipe the nav bar sideways for up to 5 of your apps, with bigger icons and an option to hide nav bar labels.
- Media Controls: previous/play/pause buttons in the panel's status bar that control whatever is playing.
- Ambient-LED accent sync that follows the Thor's stick LED color, with an option for Android's own colors to follow it too.
- Quick Launch, a one-tap app launcher button in the nav bar.
- The panel remembers which page you left it on.
- Battery time estimate and an option to hide the network-speed readout.
- Settings backup and restore.
- In-app updates that check GitHub for new releases, show patch notes, and install in one press, with a What's New tour after updating.
- Full gamepad navigation across the whole UI.

## Requirements

- An AYN Thor, the dual-screen Android handheld this targets.
- The stock Dual-Screen Assistant present on the device — Command Panel loads AYN's icons from it at runtime rather than bundling copies.
- Root is obtained through the Thor's own PServerBinder, the same mechanism the stock app uses — no custom firmware or unlock needed.
- A Replace Stock Assistant toggle decides whether Command Panel or the built-in app answers the hardware button.
- If Better Dual Screen Assistant is installed, Command Panel detects it and stands by while BDSA's Replace stock assistant is on; it takes over automatically when that option is turned off.
- ClusterTune features need the ClusterTune app installed.
- System Shade needs notification access, which Command Panel asks for when you turn it on.

## Setup guide

- Download and install the latest release (v0.16.0) from the releases page.
- Install Command Panel side-by-side with the stock assistant; use the Replace Stock Assistant toggle to decide whether Command Panel or the built-in app answers the hardware button.
- If you're already on an earlier version, the app updates itself from inside the app.
- To save Replay Buffer clips from Back Button Hero, install TCP SC (tcp-sc-<version>.apk) after Command Panel, or press Install on the TCP SC card in Replay.
- In Back Button Hero, pick a gesture or a Back + button combo, then choose Launch app → TCP SC → bottom screen, so the game on the top screen keeps focus.
