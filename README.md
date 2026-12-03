<div align="center">

<img src="assets/flhat-banner.svg" alt="FLHAT — Florian Home Assistant Theme" width="100%" />

<br /><br />

<img src="assets/flhat-icon.svg" alt="FLHAT Flat Icon" width="76" height="76" />

# **FLHAT** — **Fl**orian **H**ome **A**ssistant **T**heme

**A razor-sharp, strictly flat (`0px`), borderless design system, live Sidebar Editor, and deep Shadow DOM styling engine for Home Assistant & Mushroom Cards.**

<p>
  <img src="https://img.shields.io/badge/Version-v2.0.6-c8a21a?style=flat-square&labelColor=191817" alt="Version v2.0.6" />
  <img src="https://img.shields.io/badge/Style-0px%20Ultra--Flat-eae7e3?style=flat-square&labelColor=191817" alt="Zero-Radius Flat" />
  <img src="https://img.shields.io/badge/Mushroom-100%25%20Supported-48c774?style=flat-square&labelColor=191817" alt="Mushroom Ready" />
  <img src="https://img.shields.io/badge/HACS-Custom%20Integration-689ef2?style=flat-square&labelColor=191817" alt="HACS Ready" />
  <img src="https://img.shields.io/badge/License-MIT-e86852?style=flat-square&labelColor=191817" alt="MIT License" />
</p>

</div>

---

## Architectural Blueprint

**FLHAT** (*Florian Home Assistant Theme* — pronounced **FLAT**) eliminates rounded Material pills, blurred shadows, and noisy borders across Home Assistant desktop, wall tablets, and the iOS/Android Companion App — replacing them with calm tonal surfaces, Swiss tabular typography, and granular live geometry controls.

```text
 ███████╗██╗     ██╗  ██╗ █████╗ ████████╗     ┌───────────────────────────────────────────────┐
 ██╔════╝██║     ██║  ██║██╔══██╗╚══██╔══╝     │ SIDEBAR  │  BUTTONS & SCENES                   │
 █████╗  ██║     ███████║███████║   ██║        │──────────│  [  DAY  ]  [ NIGHT ]  [ ALL OFF ]   │
 ██╔══╝  ██║     ██╔══██║██╔══██║   ██║        │ OVERVIEW │──────────────────────────────────────│
 ██║     ███████╗██║  ██║██║  ██║   ██║        │ HOME   ▌ │  MUSHROOM LIGHTS      [OKLCH ACCENT] │
 ╚═╝     ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝        │ MAP      │  [■] Ceiling Rear   █████░░░░  50%  │
  Florian Home Assistant Theme  ·  v2.0.6      │ ENERGY   │  [■] Uplight Door   ███████░░  70%  │
  Zero Shadows · 0px Geometry · Live Sidebar   │ FLHAT  ▌ │  [■] Room Climate   22.17°C  /╲/╲─── │
                                               └───────────────────────────────────────────────┘
```

---

## Design System Tokens

| Token Layer | Default Value | Purpose | Live Adjustable? |
| :--- | :--- | :--- | :--- |
| **Dashboard Canvas** | `#191817` | Main dashboard & viewport background | Yes (Color picker + presets) |
| **Card Surface** | `#232220` | Flat elevated tile, Mushroom & list strips | Yes (Neutral Grey / Tonal / Contrast) |
| **Card Hover** | `#2b2a27` | Subtle hover step with zero drop shadow | Yes (Color picker) |
| **Sidebar & Header** | `#191817` | Independent chrome surface + divider color | Yes (Separate pickers + `= Dashboard`) |
| **Sidebar Seams** | `0px–4px` | Full-width divider line between **every** sidebar item | Yes (100% edge-to-edge width) |
| **Geometry Radii** | `0px` (All 6) | Separate Card, Button-Card, Badge, Control, Slider & Icon radii | Yes (`0px–24px` each) |
| **Typography** | `JetBrains Mono` | Tabular figures, scale (`85%–120%`), weights & casing | Yes (6 fonts + casing rules) |
| **Per-Section OKLCH** | `10 Matchers` | Independent perceptual OKLCH hue per Lovelace section | Yes (Live slider + regex filter) |

---

## Style Engine Capabilities

| Home Assistant Area | Coverage & Highlights | Key Elements Targeted |
| :--- | :--- | :--- |
| **Core Tile & Light Cards** | Split X/Y card padding, custom element gap, icon-box radius (`0–24px`), card outer margin & border rules | `hui-tile-card`, `ha-tile-icon`, `ha-tile-info` |
| **Mushroom Cards** | Full `lovelace-mushroom` styling: card padding, icon shape radius, chips/badges radius, slider height & flat colors | `mushroom-light-card`, `mushroom-chips-card`, `mushroom-slider`, `mushroom-shape-icon` |
| **Button Cards** | Preserves custom `button-card` background/state colors & explicit heights (e.g. `50px`) while applying corner radius & grid gaps | `button-card`, `hui-button-card`, `ha-control-select` |
| **Precision Sliders** | Flat bar, hairline, or minimal slider mode; independent corner radius; height up to `48px` matching adjacent buttons | `ha-control-slider`, `mushroom-slider`, brightness bars |
| **Sidebar & Top Header** | Independent background colors, 0px/1px hairline toggles, edge-to-edge sidebar item dividers across Overview → User | `ha-sidebar`, `app-header`, `ha-md-list-item`, `ha-tab` |
| **Settings & System Lists** | Flat `#232220` rows with adjustable row gap (`listGap`) and optional monochrome system icons | `ha-config-dashboard`, `ha-navigation-list`, `ha-md-list-item` |
| **Sensors & Sparklines** | Configurable graph line thickness (`1–5px`), fill opacity, and dynamic per-section OKLCH accent stroke | `hui-sensor-card`, `mini-graph-card`, `hui-graph-header-footer` |
| **Live Overlay Dock & Inspector** | Press `Alt + Shift + F` anywhere in Home Assistant for a compact floating dock + click-to-inspect Shadow DOM tag viewer | `window.FLHAT`, WebSocket storage sync |

---

## Built-in Presets & Persistence

Every setting inside the **FLHAT** sidebar panel (`flhat-panel.js`) persists directly on your Home Assistant server (`/config/.storage/flhat_config`), automatically synchronizing across browsers, wall tablets, and mobile Companion Apps.

| Preset Name | Corner Radii | Borders | Slider Style | Font Stack | Ideal Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FLHAT Flat Mono** | `0px` everywhere | `0px` borderless | `18px` Flat Bar | `JetBrains Mono` | Signature ultra-flat architectural setup |
| **FLHAT Calm Ultra-Flat** | `0px` everywhere | `0px` borderless | `14px` Thin Line | `JetBrains Mono` | Deep `#161514` contrast with wider spacing |
| **Compact Wall Tablet** | `0px` everywhere | `0px` borderless | `22px` Flat Bar | `JetBrains Mono` | Dense wall-mounted panels & touch accuracy |
| **Soft Minimalist** | `10px` cards / `8px` controls | `1px` Hairline | `18px` Flat Bar | `Plus Jakarta Sans` | Subtle rounded geometry with crisp hairlines |

> You can also **Create Custom Presets**, **Export JSON**, and **Import JSON** backups directly from the **Presets** tab in the FLHAT sidebar panel.

---

## Installation via HACS

1. Open **HACS** inside Home Assistant.
2. Click the top-right menu (`⋮`) → **Custom repositories**.
3. Paste this repository URL (`https://github.com/PhysicalMagic/ha-studio`) and select category **Integration**.
4. Click **Download**, then **restart Home Assistant**.
5. Go to **Settings → Devices & Services → Add Integration → FLHAT — Florian Home Assistant Theme** and submit.
6. Open your **Profile** (bottom-left user icon) and set **Theme** to **`FLHAT`** (or one of the 6 color variants).
7. Click **FLHAT** in the Home Assistant sidebar to customize every visual token live and save across all devices.

### Upgrading from VJ Studio (`<= v2.0.5`)

- Your existing saved theme configuration in `/config/.storage/vj_studio_config` is **automatically migrated** to `/config/.storage/flhat_config` on first setup — none of your custom slider heights, padding tweaks, or color rules are lost.
- After updating in HACS and restarting Home Assistant:
  1. Add **FLHAT — Florian Home Assistant Theme** under **Settings → Devices & Services → Add Integration**.
  2. Select **`FLHAT`** in your user **Profile → Theme**.
  3. Optionally remove the old **VJ Studio** integration entry once you confirm your FLHAT sidebar panel shows your migrated settings.

---

## Changelog

### v2.0.6 — FLHAT Rebrand & Full English Release
- Rebranded the entire theme, HACS integration (`custom_components/flhat`), YAML themes (`FLHAT`, `FLHAT Gold`, `FLHAT Amber`, `FLHAT Green`, `FLHAT Blue`, `FLHAT Red`, `FLHAT Teal`), Shadow DOM engine (`flhat-ha.js`), Sidebar Editor (`flhat-panel.js`), and Control Hub (`100%` English).
- Added flat architectural SVG icon (`assets/flhat-icon.svg`) and banner (`assets/flhat-banner.svg`).
- Added automatic server-side migration from `.storage/vj_studio_config` to `.storage/flhat_config` plus legacy preset ID aliases.
- Updated global keyboard shortcut to `Alt + Shift + F` (while keeping `Alt + Shift + V` active as fallback).

### v2.0.5 — Button-Card Preservation & Full-Width Sidebar Dividers
- Preserved native `button-card` / `hui-button-card` inner padding and explicit heights (e.g. `50px`) by default, with an explicit toggle to override button padding when desired.
- Made **Sidebar Item Divider / Gap** span `100%` edge-to-edge across every sidebar item (Overview through Settings, Notifications, and User Profile).

### v2.0.4 — Split Component Radii, 48px Sliders & Preserved Button Colors
- Split **Button Radius**, **Badge & Chip Radius**, **Card-Control Radius**, and **Slider Corner Radius** independently from **Card Corner Radius**.
- Raised max **Slider Height** to `48px` so sliders align flush with adjacent square or rectangular buttons.
- Added **Button Color Mode** (`Keep Custom Colors` / `Force Neutral Grey`) so state-colored `button-card` tiles retain their dynamic backgrounds.

### v2.0.3 — Split Card Padding (X/Y), Element Gap & Chrome Colors
- Split **Card Gap** (between cards) from **Card Inner Element Gap** (inside cards).
- Split **Card Inner Padding** into independent Horizontal (`X`) and Vertical (`Y`) tokens without fixed row-height clamping.
- Added custom pickers for **Sidebar Background**, **Header Background**, **Header Border Color**, **Sidebar Outer Border Color**, and **Sidebar Item Divider**.

### v2.0.2 — Complete Mushroom Cards Support (`lovelace-mushroom`)
- Deep Shadow DOM injection and `--mush-*` token mapping for `mushroom-light-card`, `mushroom-chips-card`, `mushroom-slider`, `mushroom-shape-icon`, `mushroom-title-card`, and `mushroom-button`.

### v2.0.1 — Split Section Gaps & UI Polish
- Replaced browser-native range sliders inside the editor with custom flat sliders.
- Split **Section Gap** into independent **Column Gap (X)** and **Row Gap (Y)** sliders.

### v2.0.0 — Native Sidebar Editor & Server Persistence
- Introduced the admin-only Home Assistant Sidebar Panel, server-side WebSocket persistence, multi-preset management, JSON import/export, and the `Alt + Shift + F` Live Overlay Dock.
