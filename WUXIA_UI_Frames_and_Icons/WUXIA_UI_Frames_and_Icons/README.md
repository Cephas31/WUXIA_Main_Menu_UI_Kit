# WUXIA COMBAT — Standalone decorative UI assets

Supplementary art pack for WUXIA_Main_Menu_UI_Kit.zip. The original React starter drew menu frames using CSS; this pack supplies individual importable SVG and transparent PNG assets, based on the same black-and-gold menu art direction. It does not modify the prior React source package.

## Folders
- svg/frames and png/frames: reusable, empty decorative frames. Normal, hover/focus, pressed, disabled and primary Start Game frame; HUD square, currency pill, player plaque, avatar ring, version badge and XP bar track/fill.
- svg/icons and png/icons: original 13 menu/HUD vector icons from the earlier starter, now also exported individually to transparent 256×256 PNG.
- svg/buttons and png/buttons: five precomposed main menu plates with their matching icon at left and chevron at right; three HUD plates with icons. They intentionally contain **no label text**. Add live labels, subtitles and interactions in React.
- WUXIA_UI_Frame_Icon_Preview.svg/png: illustrative labeled contact sheet.
- asset_manifest.json: asset paths, dimensions and file types.

## Recommended React integration
For dynamic states, use empty frames and icons as separate layers to change frame background independently:
```tsx
<button className="wuxia-button" onClick={startGame} aria-label="Start Game">
  <img className="wuxia-frame" src="/assets/frames/start_game_frame.svg" alt="" />
  <img className="wuxia-icon" src="/assets/icons/start.svg" alt="" />
  <span className="wuxia-copy"><strong>Start Game</strong><small>Begin your Wuxia journey</small></span>
  <img className="wuxia-chevron" src="/assets/icons/chevron.svg" alt="" />
</button>
```
Use position:relative on the button, absolute frame within the button with width/height 100%, and place actual text and icons in a foreground flex layer. Preserve the frame ratio (start 600×158, standard 560×116). The built-in transparent padding of frames accommodates glow and outlines. Set the regular button's background to the normal frame; on pointer hover or keyboard focus select menu_frame_hover.svg; on active select menu_frame_pressed.svg; on disabled select menu_frame_disabled.svg. Prefer SVG for crisp scaling in web UI; PNG is available for engines that prefer textures. The prior React CSS implementation can remain in place or be adapted to these assets.

For quicker static assembly use a precomposed button plate (e.g. buttons/game_modes_plate.svg), then overlay the label and subtitle only. Do not overlay an additional menu icon onto these plates; the icon and chevron are already included. No text should be baked into the in-game button, so translation, scaling, accessibility, and active states remain dynamic.

The Start Game icon intentionally uses crossed fists rather than weapons, in keeping with the unarmed gameplay direction. The frame shapes and metallic decoration are new vector interpretations of the supplied reference, not direct raster extractions from a flattened screenshot.
