# WUXIA COMBAT — Main Menu Asset + React 19 Starter Kit

This is a layered, independently rendered web game menu inspired by the supplied original WUXIA COMBAT reference. It is a working interface prototype, not a full combat game.

## Quick start

### Source development (TypeScript / React 19 / Vite)
1. Install Node.js 20+ and npm.
2. Unzip this package and open the folder containing package.json.
3. Run:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. For an optimized production build, run `npm run build`. For the compiled build, run `npm run preview`.

### Preview the bundled compiled build without installing npm dependencies
Use a local HTTP server from the package folder, e.g.:

```sh
python -m http.server 4173 --directory dist
```

Open http://localhost:4173 in a browser. Do not double-click dist/index.html: some browsers block local ES modules under the file protocol.

## What's included
- `public/assets/` — separate reconstructed temple backdrop, logo, two isolated unarmed fighter images, dry-brush decoration, original scalable SVG icon/avatar files.
- `src/App.tsx` — reusable React/TypeScript components and interactive menu logic.
- `src/styles.css` — scalable 16:9 layout, metallic button frames, live typography, profile and currency widgets, gentle motion, layered art and dialogs.
- `dist/` — tested compiled menu, ready to serve over HTTP.
- `docs/` — reference art, implementation specification, asset manifest, validation report.
- `package-lock.json` — exact dependency resolution from the tested build.

## Menu behavior
Start Game opens character selection, then emits the selected protagonist and mode; Game Modes offers Campaign, Survival and Challenge. The selected fighter must remain fixed for the whole run in the real combat engine. Rewards, player statistics, profile editing, notifications and settings use demo/local state to illustrate UI behavior. The demo's balance, profile and settings are stored locally in the browser. Exit and wallet buttons emit host integration requests. There is no real purchase service, audio playback, combat engine, or achievement backend in this starter.

## Engine integration
Either pass `onRequest` into the App component, or listen for the documented `wuxia:menu-request` event. The host should validate the payload, route to the actual game scene, supply real player state, implement game exits, and connect audio preferences. See docs/IMPLEMENTATION_SPEC.md for integration details.

The demo version badge v1.5.0 is retained from the visual reference only. It does not identify the underlying installed game version.

## Assets and visual fidelity
The original menu's hidden scenery was reconstructed (not recovered pixel-for-pixel). The characters are newly generated and isolated to eliminate swords and light trails, consistent with WUXIA's hand-to-hand design. The start icon uses crossed fists rather than crossed swords. The text labels, values and geometric frames are live UI, not baked into a single image. All supplied images are menu artwork, not combat animation sprites. The layout is landscape-first, with aspect-preserving letterboxes on wider screens or portrait devices.
