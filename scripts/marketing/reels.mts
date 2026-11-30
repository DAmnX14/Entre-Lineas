/**
 * Genera los reels animados (MP4 1080×1920, 30 fps, sin audio) en marketing/videos/.
 * Uso:  npx tsx scripts/marketing/reels.mts [nombre ...]
 * Requiere Playwright con Chromium y ffmpeg instalados.
 * El audio se agrega en Instagram o TikTok, con una canción en tendencia.
 */
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright") as typeof import("playwright");

const ROOT = path.resolve(import.meta.dirname, "../..");
const OUT = path.join(ROOT, "marketing", "videos");
const TEMPLATE = pathToFileURL(path.join(import.meta.dirname, "reel.html")).href;
const file = (p: string) => pathToFileURL(path.join(ROOT, p)).href;
const mock = (slug: string, kind: "tapa" | "abierto" = "tapa") => file(`public/mockups/${slug}-${kind}.webp`);
const URL = process.env.MARKETING_URL ?? "entre-lineas.up.railway.app";
const FPS = 30;

const REELS: Record<string, Record<string, unknown>> = {
  "reel-01-la-pregunta": { reel: "pregunta", cover: mock("mama-contame-tu-historia") },
  "reel-02-navidad": {
    reel: "navidad",
    books: [
      { label: "Para mamá", title: "Mamá, contame tu historia", photo: mock("mama-contame-tu-historia") },
      { label: "Para papá", title: "Papá, contame tu historia", photo: mock("papa-contame-tu-historia") },
      { label: "Para la abuela", title: "Abuela, contame tu historia", photo: mock("abuela-contame-tu-historia") },
      { label: "Para tu pareja", title: "Nuestra historia de amor", photo: mock("nuestra-historia-de-amor") },
    ],
  },
  "reel-03-preguntas-abuela": {
    reel: "abuela",
    cover: mock("abuela-contame-tu-historia"),
    open: mock("abuela-contame-tu-historia", "abierto"),
    questions: [
      "¿Cómo conociste al abuelo?",
      "¿Qué se bailaba en tus tiempos?",
      "¿Qué receta no se puede perder?",
      "¿Qué querés que sepan tus nietos?",
    ],
  },
  "reel-04-como-funciona": {
    reel: "pasos",
    steps: [
      { title: "Elegí a quién", text: "Mamá, papá, los abuelos, tu pareja o vos. Cada libro tiene preguntas para ese vínculo.", photo: mock("abuelo-contame-tu-historia") },
      { title: "Físico o PDF", text: "Tapa dura para regalar, o PDF para descargar al instante e imprimir en casa.", photo: mock("papa-contame-tu-historia", "abierto") },
      { title: "Regalá su historia", text: "La completa a su ritmo, con su letra y sus fotos. Un recuerdo para toda la familia.", photo: mock("nuestra-historia-de-amor") },
    ],
  },
};

const only = process.argv.slice(2);
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

for (const [name, data] of Object.entries(REELS)) {
  if (only.length && !only.includes(name)) continue;
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto(`${TEMPLATE}?k=${name}#${encodeURIComponent(JSON.stringify({ ...data, url: URL, logo: file("assets/pdf/logo.png") }))}`);
  await page.waitForSelector("body[data-ready='1']");
  const duration = (await page.evaluate("window.DURATION")) as number;
  const frames = Math.round(duration * FPS);

  // Los cuadros se envían directo a ffmpeg (JPEG por la entrada estándar).
  const ff = spawn(
    "ffmpeg",
    ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "medium", "-crf", "20", "-movflags", "+faststart", path.join(OUT, `${name}.mp4`)],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  for (let f = 0; f < frames; f++) {
    await page.evaluate(`window.render(${f / FPS})`);
    const buf = await page.screenshot({ type: "jpeg", quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  // Portada del reel (cuadro del final)
  await page.evaluate(`window.render(${duration - 0.5})`);
  await page.screenshot({ path: path.join(OUT, `${name}-portada.jpg`), type: "jpeg", quality: 90 });
  await page.close();
  console.log("listo", name, `${duration}s`);
}
await browser.close();
