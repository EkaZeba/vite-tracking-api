
# TrackSync — Lab Project

This repository contains the TrackSync UI built for the lab exercise (React + Vite + Tailwind CSS). The project implements reusable components, a responsive layout, and a simple mock tracking form.

## Deliverables
- Source code: this repository (zip with full project).
- Screenshot: capture the running app (instructions below).
- Lab README: component breakdown, run instructions, and tools used (this file).

---

## Components (src/components)
- Header: [src/components/Header.jsx](src/components/Header.jsx#L1) — logo, navigation links, CTA buttons.
- Footer: [src/components/Footer.jsx](src/components/Footer.jsx#L1) — site footer; uses the project's primary brown background.
- HeroSection: [src/components/HeroSection.jsx](src/components/HeroSection.jsx#L1) — landing hero with tracking form.
- TrackingCard: [src/components/TrackingCard.jsx](src/components/TrackingCard.jsx#L1) — individual tracking status card.
- FeatureSection: [src/components/FeatureSection.jsx](src/components/FeatureSection.jsx#L1) — features and how-it-works steps.
- Button: [src/components/Button.jsx](src/components/Button.jsx#L1) — reusable button variants.
- Layout: [src/components/Layout.jsx](src/components/Layout.jsx#L1) — page wrapper (Header + Footer).

Pages:
- Home: [src/pages/Home.jsx](src/pages/Home.jsx#L1) — composes the above components into the main page.

Config:
- Tailwind config: [tailwind.config.js](tailwind.config.js#L1) — defines the `primary` brown color palette used across the UI.

---

## How to run locally
1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

3. Open the site in your browser at the URL printed by Vite (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

---

## Prepare ZIP for submission
From the repository root (PowerShell):

```powershell
# create a zip of the project (exclude node_modules if desired)
Compress-Archive -Path . -DestinationPath ..\tracking-site.zip -Force
```

Or using a Windows command prompt with PowerShell available:

```powershell
Remove-Item ..\tracking-site.zip -ErrorAction SilentlyContinue; Compress-Archive -Path . -DestinationPath ..\tracking-site.zip
```

If you want to exclude `node_modules` to reduce size, create a zip from a clean build folder or use a tool like 7-Zip with exclusion rules.

---

## Screenshot instructions
- Manual: open the running app in your browser and take a screenshot (Windows: `Win+Shift+S` to use Snip & Sketch). Save the screenshot to the project root as `screenshot.png`.
- Automated (optional): use Puppeteer to capture a screenshot. Example Node script:

```js
// scripts/screenshot.js (example)
const puppeteer = require('puppeteer');
(async () => {
	const browser = await puppeteer.launch();
	const page = await browser.newPage();
	await page.goto('http://localhost:5173');
	await page.screenshot({ path: 'screenshot.png', fullPage: true });
	await browser.close();
})();

// then run:
// npm i -D puppeteer
// node scripts/screenshot.js
```

---

## Tools & Libraries used
- React (Vite template)
- Tailwind CSS (utility-first styling)
- Node.js & npm

Key files:
- [src/App.jsx](src/App.jsx#L1) — root app wiring.
- [src/main.jsx](src/main.jsx#L1) — entry file.

---

## Notes & Next steps
- Navigation links in the header anchor to sections on the Home page (`#home`, `#tracking`, `#services`, `#about`, `#contact`).
- Primary color palette is in [tailwind.config.js](tailwind.config.js#L1) under `theme.extend.colors.primary` — adjust values there to match Figma precisely.
- Contact section updated with email `deppjerome@gmail.com` and phone `+237 654949440`.

If you'd like, I can:
- Commit and push this repo to a new GitHub repository (I can provide the git commands),
- Add an automated screenshot script in `package.json` scripts,
- Produce a ZIP here and attach it if you want me to prepare it in the workspace.
