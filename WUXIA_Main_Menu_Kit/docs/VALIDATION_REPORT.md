# Validation — main menu starter

Build: PASS (`tsc --noEmit && vite build`), using installed React 19 / React DOM 19, Vite 6 and TypeScript. All 19 supplied PNG/SVG asset files were validated as readable PNG or parseable XML.

Browser smoke test: PASS — served bundled production build over local HTTP in headless Chromium; desktop 1536×864 and mobile landscape 844×390. Visual review confirmed artwork on independent layers, readable reference-inspired controls, consistent footer and game canvas with no clipping; mobile settings panel was inspected for compact layout.

Verified:
- All image files loaded; no missing image URLs.
- Start Game → select Tiger → Start Campaign emitted correct typed start payload.
- Game Modes → Survival → Start Survival emitted correct mode.
- Achievements dialog displays illustrative milestones.
- Claim demo reward added 100 gold and persisted across page reload; duplicate claim disabled.
- Gold and gem panels emit respective wallet events.
- Profile name edit persists locally.
- Motion preference toggles and persists; settings modal visible at small landscape size.
- Notifications read indicator is dismissed within session.
- Exit emits host request.
- Escape closes panels and restores menu.
- Game canvas preserves 16:9 at both sizes; no uncaught JavaScript errors.
- No underlying full combat, live audio, wallet/payments, backend, mobile hardware or existing Godot integration was tested. Production version, player values, achievements and rewards remain placeholders until host integration.

The source reference contains sword-based artwork. The supplied menu replaces both swords and colored energy trails with unarmed poses and changes the CTA to crossed fists. Reconstructed artwork matches the overall art direction but is not pixel-perfect extraction.
