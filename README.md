# El hijo que se fue… y el padre que nunca dejó de esperar

Video vertical de motion graphics **9:16 (1080×1920, 30 fps, 60.0 s exactos)** creado con **HyperFrames**, basado en la parábola bíblica del hijo pródigo (**Lucas 15:11-32**).

## Descargar el video final (MP4)
El video renderizado en alta calidad (`el-hijo-prodigo-60s-vertical.mp4`, 31.3 MB, listo para TikTok, YouTube Shorts e Instagram Reels) está adjunto en el **Release `v1.0.0`** de este repositorio.

## Estructura del proyecto HyperFrames
- `index.html` — Composición raíz (1080×1920, 30 fps, 60 s), montaje de las 9 escenas, subtítulos y pistas de audio con automatización de volumen (*ducking*).
- `compositions/s1-abandono.html` … `compositions/s9-ensenanza.html` — Las 9 escenas cinematográficas sincronizadas segundo a segundo (`0–5`, `5–12`, `12–20`, `20–28`, `28–36`, `36–44`, `44–52`, `52–57`, `57–60 s`).
- `compositions/captions.html` — Subtítulos cinéticos palabra por palabra sincronizados con la narración.
- `assets/js/world-art.js` — Rigs 2D consistentes del hijo, el padre, la casa y los escenarios bíblicos.
- `assets/js/atmosphere.js` — Motor determinista en Canvas de rayos volumétricos, polvo dorado, viento, hojas y lluvia ligera.
- `assets/audio/` — Narración en español latino (`narration.wav`), banda sonora original de piano/chelo/cuerdas (`score.wav`) y efectos foley (`sfx-*.wav`).
- `REVIEW.md` — Reporte de validación técnica (`hyperframes check`), revisión visual y medición de audio.

## Comandos locales
```bash
npm run dev     # Vista previa interactiva en HyperFrames Studio
npm run check   # Validación completa (lint, runtime, zona segura 9:16, contraste y audio)
npm run render  # Render a MP4
```
