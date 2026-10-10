# Gaussian Splat Spatial Monograph — Reference-Aligned Architecture

A complete redesign aligning the portfolio with the two provided visual references: massive bold condensed typography with orange bracket tags (Image 1), bottom-left name placement with a live XYZ axis indicator synced to the 3D Gaussian splat camera (Image 2), a pure black base canvas, and an interactive-on-load WebGL Gaussian splat engine with a Polycam embed toggle.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> **Key Decisions Confirmed with User**:
> 1. **Base Canvas Tone**: Pure deep black canvas (`#05070B` / `#000000`).
> 2. **Name Placement (Image 2)**: Anchored prominently in the hero view at the bottom-left in massive, heavy condensed uppercase typography (e.g., `SACHIN S. IYER` / customizable moniker).
> 3. **Live XYZ Axis Indicator**: Positioned directly on the right side of the artist's name, dynamically displaying real-time coordinate readouts ($X$, $Y$, $Z$ angles, azimuth, elevation, and distance) calculated frame-by-frame from the live 3D Gaussian splat camera.
> 4. **Accessible on Load & Interactive Background**: The 3D Gaussian splat engine initializes immediately on page load, accepting orbit drag, touch, and scroll interactions directly without blocking the UI. Includes a seamless Polycam viewer toggle.
> 5. **Section Headers & Tabs (Image 1)**:
>    - Section headers styled after Image 1 with huge condensed block typography, accompanied by distinct orange bracket labels (`[Title]`, `[Description]`, `[L-01]`, `[Index]`).
>    - Minimalist industrial tabs with bracket labels: `[01] 3D WORK` and `[02] VISUALS & EXPERIENCE`.
> 6. **Header**: Clean and unobstructed, containing strictly the menu icon on the side.

---

## 1. Overview & Core Concept

- **What It Does**: Merges industrial archive graphic design with spatial computing. The visitor explores an interactive 3D Gaussian splat volume on load while telemetry indicators reflect camera coordinates in real time alongside the creator's name and portfolio archives.
- **Key Value**: Bridges physical archive editorial aesthetics (bracket metadata, folder tabs, high-impact condensed type) with cutting-edge real-time 3D Gaussian splatting.

---

## 2. User Experience & Visual Design

### Key Layout & Interaction Zones

1. **Top Bar**:
   - Strictly the minimalist menu icon on the side (triggering a sleek drawer for tab jumps, bio editor, and contact).
2. **Landing Hero (Image 2 Composition)**:
   - **Top-Right & Center**: Statement bio description (`[intro]` tag, creator statement, coordinates).
   - **Bottom-Left**: Massive, bold condensed uppercase name.
   - **Directly Right of Name**: Interactive **XYZ Axis Indicator** displaying:
     - 3D Wireframe Gimbal / Compass Widget (rotates dynamically with the scene).
     - Live coordinate telemetry: $X$, $Y$, $Z$ rotation values in degrees, pitch, and zoom depth.
3. **Interactive 3D Gaussian Splat Background**:
   - Runs WebGL 3D point-splat rendering in real time on load.
   - User mouse/touch drag anywhere on the canvas immediately manipulates the 3D splat and smoothly updates the XYZ indicator.
   - Polycam toggle button allows switching directly to the user's Polycam capture embed.
4. **Section Headers & Tabs (Image 1 Composition)**:
   - Industrial tabs with bracket labels: `[01] 3D WORK` and `[02] VISUALS AND EXPERIENCE`.
   - Massive condensed headers with orange bracket labels: `[Title]`, `[Archive]`, `[01-A]`.
5. **Project Grid**:
   - Frameless, high-resolution photography with clean metadata below (Title, Year, Medium, Description, Software Pipeline).
   - Lightbox modal for full-resolution inspection.

---

## 3. Technical Architecture & Data Strategy

```
┌─────────────────────────────────────────────────────────────────┐
│                      Fullscreen Background                      │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │  Real-Time WebGL 3D Gaussian Splat Canvas               │   │
│   │  - Frame-by-frame Camera State: { x, y, z, theta, phi } │   │
│   │  - Polycam Toggle Switch                                │   │
│   └─────────────────────────────────────────────────────────┘   │
└────────────────────────────────┬────────────────────────────────┘
                                 │ Live Camera Coordinates
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                 Interactive DOM Overlay                         │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Top Header: Menu Icon Only                                │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Hero (Image 2):                                           │  │
│  │ [intro] Bio Description                                   │  │
│  │                                                           │  │
│  │ [ ARTIST NAME ] ───► [ LIVE XYZ AXIS INDICATOR ]          │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Industrial Section Tabs & Headers (Image 1):              │  │
│  │ [01] 3D WORK  |  [02] VISUALS AND EXPERIENCE              │  │
│  │ [Title] HEAVY CONDENSED SECTION HEADER                    │  │
│  └───────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ Project Grid & Inspection Modals                          │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. Implementation Steps

1. **Camera State & Telemetry Bridge**:
   - Expose real-time orbital angles and Cartesian vector coordinates $(X, Y, Z)$ from the Gaussian splat renderer via a shared hook or callback.
2. **Build XYZ Axis Indicator Component**:
   - Visual 3D axis widget (RGB axis lines + numeric degrees telemetry) positioned directly to the right of the artist's name.
3. **Hero Reorganization (Image 2)**:
   - Relocate the artist name to the bottom-left in heavy condensed typography, flanked by the XYZ indicator.
   - Place the bio description and `[intro]` tag in the top/right area.
4. **Style Section Headers & Tabs (Image 1)**:
   - Implement the `[01]` industrial tabs and orange bracket labels (`[Title]`, `[Description]`, `[L-01]`) with heavy condensed titles.
5. **Verify**:
   - Run compilation checks (`compile_applet`) and verify real-time coordinate updates and smooth performance.
