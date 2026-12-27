# Review — El hijo que se fue… y el padre que nunca dejó de esperar

## Creative Calls & Architecture
- **Format**: 1080×1920 vertical (9:16), 30 fps, exact duration `60.00s` (1,800 frames), zero blank/black/white opening frame (Frame 0 opens full-bleed on the dusk Judean house, Father, Son, and first retention hook).
- **Art Style & Character Continuity**: Built a shared 2D editorial gouache/silhouette SVG character rig & world library (`assets/js/world-art.js`) paired with a deterministic timeline-driven Canvas atmosphere engine (`assets/js/atmosphere.js`) for volumetric light shafts, floating dust/golden embrace particles, wind ribbons, drifting olive leaves, and soft diagonal light rain. Both characters (Young Son in cream/sage/terracotta turning weathered grey-slate in hardship; Elderly Father in deep slate-blue mantle, cream robe, gold sash, and silver-white hair/beard) and the Father's arched hillside house stay 100% consistent across all 9 scenes without deformed hyperrealistic faces or neon colors.
- **Audio & Synchronized Captions**: Synthesized Latin American Spanish narration (`es-MX-JorgeNeural`) with scene-tuned emotional prosody and studio vocal mastering (`assets/audio/narration.wav`), synced word-by-word kinetic captions (`compositions/captions.html`), composed an original 60-second Piano + Cello + Strings + Harp/Celesta film score rendered via `GeneralUserGS` / `TimGM6mb.sf2` (`assets/audio/score.wav`) with sudden reduction at `12.0s` and ascending strings crescendo at `44–57s`, plus bespoke foley SFX (wooden door, receding footsteps, wind, light rain, returning footsteps, running footsteps, subtle final chime) mixed with HyperFrames `data-automation` ducking so narration sits clearly above the music.

## Checks & Visual Review Passes
- **Pass 1 → Pass 2 Fixes**:
  - Replaced second `tl.fromTo()` exit tweens with `tl.to()` across scenes (`s1`–`s8`), eliminating all 12 `gsap_repeated_fromto_without_baseline` warnings and removing ghosted title overlaps.
  - Feathered volumetric light rays at their origin in `assets/js/atmosphere.js` to remove flat top-edge cutoffs seen in `s2`, `s5`, and `s8`.
  - Lifted world SVG `viewBox` framing (`y=225`) and removed the translucent caption pill box so floating warm-white & gold kinetic subtitles sit cleanly below the characters' feet inside the universal 9:16 safe area (`y=1122..1248`, `x=164..774`).
  - Clipped Scene 5's light-theme top scrim inside `#s5-memory-mask` so the iris reveal opens cleanly out of dark slate.
  - Deepened top/bottom scrims and moderated Scene 8's center halo so all 25 contrast checks pass WCAG AA (`25/25`) and embracing faces stay expressive and readable.
- **Final `hyperframes check` Gate (`5a753002-e752-4d62-a587-0b841c1ef6ff.json`)**:
  - Lint: `0 errors, 0 warnings` (11/11 files)
  - Runtime: `0 errors, 0 warnings`
  - Layout (including 9:16 TikTok/Reels/Shorts safe area): `0 errors, 0 warnings`
  - Contrast: `0 errors, 0 warnings` (`25/25` passed)
  - Audio: `0 errors, 0 warnings`
- **Intentionally Kept Warning**:
  - `craft / line_unread` on `#s1-title-1` (`2.04s` vs `2.40s` floor): Scene 1 spans exactly `0–5s` and carries both requested opening retention hooks back-to-back (`0.0–2.04s` and `2.06–4.92s`), giving the second longer 10-word hook `2.80s` (above its floor) while preserving brisk TikTok/Shorts hook pacing.

## Weakest Shot & Future Polish Opportunity
- Scene 4 (`s4-punto-bajo.html`) keeps a subdued single-camera farmyard framing for 8 seconds; with extra budget, adding a mid-scene close-up cutaway of the Son's hands resting on the weathered timber rail would heighten the contrast before Scene 5's warm memory iris.

## Final Render Verification
- **Output file**: `output/el-hijo-prodigo-60s-vertical.mp4` (`31.3 MB`, H.264 `1080×1920`, `30 fps`, `1,800` frames, exact duration `60.000000 s`, AAC `48 kHz` stereo).
- **Audio verification (measured programmatically via `npx hyperframes audio`, not listened to directly)**:
  - Integrated loudness: `-14.5 LUFS` (social target: `-16` to `-14 LUFS`), max short-term `-13.1 LUFS`.
  - True peak: `-1.0 dBTP`, `0` clipping events, `0` audio warnings.
  - Dominant signal classified as `voice` (confirming clear narration over music/SFX), first onset at `0.208 s`, clean fade-out tail ending at `59.531 s`, `366` detected onsets across all 9 scenes.
- **Encoded frame spot-checks**: Extracted and visually inspected Frame 0 (`0.0 s`, full-bleed sunset & opening hook, zero black/blank start), Embrace (`54.5 s`), and Ending (`58.6 s`).
