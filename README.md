# Spatial & 3D Gaussian Splat Portfolio

A high-performance, minimalist spatial computing and 3D design portfolio built with React 19, TypeScript, Tailwind CSS v4, and Vite. Features a fullscreen interactive 3D Gaussian Splat background, real-time XYZ camera coordinate telemetry, industrial bracket catalog tabs (`[01] 3D WORK`, `[02] VISUALS AND EXPERIENCE`), and an integrated Polycam capture embed toggle.

---

## Architecture & Features

- **Fullscreen 3D Gaussian Splat Canvas**: Full-bleed WebGL 3D point-splat rasterization running directly in the browser with orbital camera physics (mouse drag, touch drag, and zoom).
- **Real-Time XYZ Axis Indicator**: Dynamic 3D gimbal widget displaying projected $X$ (red), $Y$ (green), and $Z$ (blue) vectors synchronized frame-by-frame with camera pitch, yaw, and distance telemetry.
- **Polycam Capture Embed Toggle**: Seamless one-click switch between the custom real-time WebGL engine and an embedded [Polycam 3D capture viewer](https://poly.cam/).
- **Industrial Minimalist Typographic Hierarchy**: Massive condensed headings inspired by architectural monographs and archives, with bracket catalog badges (`[L-01]`, `[01]`, `[02]`).
- **Minimalist Industrial Tabs**: Frameless project showcase separating **3D Work** and **Visuals and Experience** with photo grids, metadata rows, and fullscreen lightbox inspection modals.
- **Side-Docked Header**: Minimalist floating hamburger menu on the side that triggers an overlay drawer for navigation and bio customization.

---

## Directory Layout

```
.
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── types/
│   │   └── portfolio.ts
│   ├── data/
│   │   └── portfolioData.ts
│   └── components/
│       ├── FullscreenSplatBackground.tsx
│       ├── XYZAxisIndicator.tsx
│       ├── TopBar.tsx
│       ├── HeroBio.tsx
│       ├── TabNav.tsx
│       ├── ProjectGrid.tsx
│       ├── ProjectModal.tsx
│       ├── BioEditorModal.tsx
│       └── Footer.tsx
└── public/
    └── fonts/
        └── (Optional custom ShermanBold.woff2 font files)
```

---

## Getting Started

### Prerequisites

- **Node.js** v20.x or higher
- **npm** v10.x or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/gaussian-splat-portfolio.git
cd gaussian-splat-portfolio

# Install dependencies
npm install
```

### Development Server

```bash
# Start local development server on port 3000
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Building for Production

```bash
# Type check and build optimized bundle
npm run build

# Preview production build locally
npm run preview
```

### Verification & Linting

```bash
# Run TypeScript compilation check
npm run lint
```

---

## Custom Font Setup (Sherman Bold)

To use your custom **Sherman Bold** font:
1. Place your font file in the `public/fonts/` directory as `ShermanBold.woff2`, `ShermanBold.otf`, or `ShermanBold.ttf`.
2. The pre-configured `@font-face` declaration in `src/index.css` will automatically bind and apply it to the main artist title.

---

## License

Apache-2.0
