# WUXIA COMBAT — Main Menu Implementation Specification

## Target
Reconstruct the shown 1536 × 864 16:9 custom WUXIA interface with independently scalable art and real interactive React 19 controls. Match the composition and visual hierarchy: strong brush wordmark on left, dueling fighters beneath, gold status HUD across top, five angled menu tiles vertically on right, tagline and version at bottom. Keep pure hand-to-hand combat. Do not implement menu as a flattened screenshot with invisible hotspots.

## Art / layer order
1. Full-bleed background: public/assets/backgrounds/main-menu.png, centered and cover-scaled.
2. Subtle cool atmospheric shading in CSS (no heavy overlay).
3. CSS elliptical contact shadows, then transparent standalone Crater and Tiger images; animate slight idle breathing via CSS transforms (optional / reduced motion respected).
4. Wordmark PNG, kept independent of text controls. Profile plaque, HUD and navigation on top.
5. Tagline brush PNG with live, selectable text. Version shape + editable version text.
6. React modal overlay for mode, fighter, settings, profile, reward, notification, wallet, and exit panels.
Only logo lettering is baked into art. All UI content and values are HTML/React. Menu action icons are separate vector assets; gold beveled boundaries are CSS polygon clips with nested fills.

## Composition (approximate normalized reference layout)
Fixed 16:9 canvas fitted within viewport. Percent positions use the game canvas, not the whole screen; CSS container units scale typography.

| Region | Position / dimensions (% of stage) |
|---|---|
| Profile | x 3.3, y 1.45, w 25.3, h 12 |
| Currency/HUD | right 1.65, y 2.15, h 7.1 |
| Logo | x 6.1, y 9.5, w 44.2, h 29.5 |
| Crater artwork | x 7, bottom 14.7, w 32, h 48.5 |
| Tiger artwork | x 35.7, bottom 14.7, w 26.8, h 46 |
| Main navigation | right 1.1, y 21.6, w 35.5, h 64 |
| Tagline | x 1.3, bottom 2.65, w 45, h 12 |
| Version | right 2.2, bottom 4.2, w 12.9, h 7.4 |

Stage width = min(viewport width, viewport height × 16/9), aspect-ratio 16/9; upright portrait relative letterbox is intentional, use landscape on handhelds. The compiled interface has a compact-screen modal rule.

## Component mapping
- App: layout, page-level state and modal route.
- HUD: Profile plaque with XP; GoldBalance and GemBalance; Rewards, Settings, Notifications buttons.
- Menu: data-driven five buttons (title, subtitle, icon, click route); primary CTA larger and illuminated.
- Artwork: images, optional CSS idle animation.
- Modal: focus management, Escape/back handling, bounded scroll; main controls inert while dialog open.
- Fighter selection: choose one from Mountain, Crater, Tiger, Shadow; send one fighter in request.
- Modes: Campaign, Survival, Challenge. Campaign 30 missions; Survival endless; Challenge is a host-routed placeholder, no game logic included.
- Settings: state and persistence; host should wire actual audio and motion settings.
- Achievements: illustrative milestones; replace with real achievement records.
- Wallet/rewards: prototype local data only; replace all rewards and balances with real wallet logic. No payment implementation.
- Profile: local editable name, demo level and XP.
- Exit: web page cannot necessarily close its own tab; host handles exit requests.

## Host event contract (TypeScript)
In src/App.tsx, App optionally takes `onRequest: (request: MenuRequest) => void` and `initialProfile` for an initial state snapshot. It also emits a typed CustomEvent:

```ts
type MenuRequest =
  | { type: "start"; fighter: "Mountain" | "Crater" | "Tiger" | "Shadow"; mode: "Campaign" | "Survival" | "Challenge" }
  | { type: "exit" }
  | { type: "wallet"; currency: "gold" | "gems" };

window.addEventListener("wuxia:menu-request", (evt) => {
  const request = (evt as CustomEvent<MenuRequest>).detail;
  // Route to your real combat engine / game scene or host service.
});
```

Use either emitted event OR callback for a single integration path to avoid duplicate start requests. InitialProfile is an initial snapshot, not a live controlled profile prop; if using Zustand or a game-data store, drive the menu from that store when integrating.

The important Campaign rule: once the start request is accepted, lock character choice for the entire run. Use the revised 30-mission campaign and V3 boss design packs for gameplay implementation; menu artwork isn't the rig.

## QA scope
Build with npm run build. Serve dist, confirm all asset links load, inspect 1536x864 and smaller landscape layouts, use keyboard navigation and Escape, open every dialog, check emitted start/exit events and saved preferences. Confirm sample-only wallet/reward/achievement copy is replaced before production. Original logo and backdrop reconstructed approximately, not pixel-identical. No real combat, audio engine, monetization, networking or authenticated profile service included.
