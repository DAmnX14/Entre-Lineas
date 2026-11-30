# Kit de marketing · Entre Líneas

Todo lo necesario para lanzar la marca y la campaña de Navidad 2026.

| Archivo | Qué tiene |
|---|---|
| [estrategia.md](estrategia.md) | Posicionamiento, públicos, pilares de contenido, canales, publicidad paga, métricas y reglas de la marca |
| [calendario-navidad.md](calendario-navidad.md) | Qué publicar cada día del 1 al 24 de diciembre, y después |
| [textos.md](textos.md) | Bio, texto para cada pieza, hashtags, anuncios, WhatsApp, newsletter y mensaje para creadores |
| [guiones.md](guiones.md) | Seis guiones para filmar con el celular, voz en off y ganchos para TikTok |
| `imagenes/` | 13 piezas para el feed (1080×1350) y 4 historias (1080×1920) |
| `videos/` | 4 reels animados (1080×1920, MP4 sin audio) con su portada |

## Piezas

**Feed:** `01-lanzamiento`, `02-navidad`, `03-carrusel-mama-1` a `7` (un carrusel de 7 placas), `04-producto-abuela`, `05-producto-pareja`, `06-producto-papa`, `07-pdf-ultimo-momento`.

**Historias:** `story-01-fecha-navidad`, `story-02-encuesta` (con espacio para el sticker de encuesta), `story-03-pack-familia`, `story-04-pdf`.

**Reels:** `reel-01-la-pregunta` (la respuesta se escribe a mano), `reel-02-navidad`, `reel-03-preguntas-abuela`, `reel-04-como-funciona`.

## Cómo regenerarlas

Las piezas se generan con código, así que se pueden cambiar textos, fechas o la dirección de la web y volver a crearlas:

```bash
MARKETING_URL=tudominio.com.ar npx tsx scripts/marketing/generate.mts
MARKETING_URL=tudominio.com.ar npx tsx scripts/marketing/reels.mts
```

Necesitan Playwright con Chromium y ffmpeg instalados.
