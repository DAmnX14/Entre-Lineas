/**
 * Genera las fotos de producto (mockups) de cada libro del catálogo:
 *   public/mockups/<slug>-tapa.webp     libro cerrado sobre la mesa
 *   public/mockups/<slug>-abierto.webp  libro abierto con respuestas a mano
 * y el índice src/lib/content/mockups.json que usa la tienda.
 *
 * Uso:  npm i -g playwright && npx playwright install chromium   (una sola vez)
 *       npx tsx scripts/mockups/generate.mts [slug ...]
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { SEED_BOOKS } from "../../src/lib/content/catalog.ts";
import { CATEGORIES } from "../../src/lib/content/taxonomy.ts";
import type { SeedBook } from "../../src/lib/content/types.ts";

// Playwright no es dependencia de la tienda: se carga el que esté instalado.
const { chromium } = createRequire(import.meta.url)("playwright") as typeof import("playwright");

const ROOT = path.resolve(import.meta.dirname, "../..");
const OUT = path.join(ROOT, "public", "mockups");
const TMP = path.join(ROOT, ".mockups-tmp");
const SCENE = pathToFileURL(path.join(import.meta.dirname, "scene.html")).href;
const MANIFEST = path.join(ROOT, "src", "lib", "content", "mockups.json");

/** Preguntas de ejemplo con su respuesta escrita a mano. Se usa la primera que exista en el libro. */
const SAMPLES: Record<string, [string, string][]> = {
  madres: [
    ["¿Cuál es el primer recuerdo que tenés?", "La cocina de la casa de Banfield. Mi mamá amasaba los domingos y yo me robaba la masa cruda cuando no miraba…"],
    ["¿Qué querías ser cuando fueras grande?", "Maestra… o trapecista. Practicaba en el patio con una soga y la escoba de la abuela. Tu abuelo casi se muere del susto."],
    ["¿Cómo eran las comidas en tu casa?", "Los domingos cocinaba la nona: ravioles con tuco. Éramos doce en la mesa y siempre sobraba para llevar."],
  ],
  padres: [
    ["¿Cuál es el primer recuerdo que tenés?", "El patio de la casa de mi abuelo, con la parra, el olor a asado y la radio a todo volumen con el partido."],
    ["¿Qué querías ser cuando fueras grande?", "Maquinista de tren. Me pasaba las tardes mirando pasar el Roca desde la vía, con tu tío, contando vagones."],
    ["¿Cómo eran las comidas en tu casa?", "Mi viejo hacía el asado y mi vieja las empanadas. Los domingos no se discutía: todos a la mesa a la una."],
  ],
  abuelos: [
    ["¿Cómo era un domingo en tu casa", "Misa temprano y después a lo de mis tíos. Los grandes jugaban a la escoba y nosotros a la escondida en el gallinero."],
    ["¿Dónde se juntaban los jóvenes en tu época?", "En el club del barrio. Los sábados había baile y mi madre me esperaba despierta hasta que volvía."],
    ["¿Qué se cocinaba los domingos?", "Ravioles caseros, con el tuco que la abuela empezaba a las siete de la mañana. La casa entera olía a domingo."],
  ],
  hermanos: [
    ["¿Cuál es el primer recuerdo que tenés de mí?", "Vos en la cuna y yo mirándote entre los barrotes, preguntándole a mamá cuándo ibas a poder jugar conmigo."],
  ],
  parejas: [
    ["¿Dónde estábamos y qué tenía puesto cada uno?", "En el cumpleaños de Caro. Vos con esa camisa a cuadros horrible, y yo no podía dejar de mirarte."],
    ["¿En qué momento te sentiste más cerca de mí?", "Aquella noche en la ruta, cuando se rompió el auto y terminamos cantando bajo las estrellas hasta que amaneció."],
    ["Dentro de cinco años nos imagino…", "…con una casa con patio, un perro que se llame Ramón y los domingos de pastas con toda la familia."],
  ],
  hijos: [
    ["Tu primera palabra:", "«Agua», pero vos decías «aba». La dijiste un martes, a upa de la abuela, y ella lloró de emoción."],
    ["Palabras que inventaste:", "«Cocholate», «tobogón de agua» por la lluvia y «la luna me sigue», cuando íbamos en el auto de noche."],
    ["Lo primero que recuerdo es…", "…el olor a jazmín del patio de mi abuela y el ruido del agua cayendo en la pileta de lavar, en verano."],
  ],
  amigos: [
    ["Dónde y cuándo nos conocimos:", "Primer día de secundaria, fila del medio. Me pediste prestada una birome y nunca me la devolviste."],
    ["La salida más épica:", "El viaje a Córdoba en el auto de tu viejo, sin aire y con un solo casete. Lo escuchamos catorce veces."],
  ],
  personales: [
    ["Lo primero que recuerdo es…", "…el olor a jazmín del patio de mi abuela y el ruido del agua cayendo en la pileta de lavar, en verano."],
    ["Algo que nunca le conté a nadie", "Que el jarrón de la abuela no lo rompió el gato. Fui yo, jugando a la pelota adentro. Perdón, Michi."],
    ["Tres palabras que me describen", "Curiosa, testaruda y sensible. Y me gustaría que me dijeran: valiente, generosa y libre."],
    ["Los valores que quiero dejar:", "La palabra que se cumple, la paciencia y la mesa siempre lista para uno más."],
  ],
};

const RECIPIENT_LABEL: Record<string, string> = { madres: "Para Mamá", padres: "Para Papá" };

function hexLum(h: string) {
  const n = parseInt(h.slice(1), 16);
  return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
}
function shade(h: string, f: number) {
  const n = parseInt(h.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(Math.max(0, Math.min(255, v * f))));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function pickSample(b: SeedBook) {
  const all = b.sections.filter((s) => s.kind === "questions").flatMap((s) => s.prompts.map((p) => ({ section: s.title, prompt: p })));
  for (const [q, a] of SAMPLES[b.category] ?? []) {
    const hit = all.find((x) => x.prompt.startsWith(q));
    if (hit) return { ...hit, answer: a };
  }
  return null;
}

function dataFor(b: SeedBook, mode: "tapa" | "abierto") {
  const cat = CATEGORIES[b.category];
  const lightInk = hexLum(cat.ink) > 0.5;
  const sample = pickSample(b);
  if (!sample) throw new Error(`Sin pregunta de ejemplo para ${b.slug}`);
  const questions = b.sections.filter((s) => s.kind === "questions");
  const second = questions.find((s) => s.title !== sample.section) ?? questions[0];
  const photos = b.sections.find((s) => s.kind === "photos");
  const titleSize = b.title.length > 40 ? 40 : b.title.length > 28 ? 46 : 54;
  return {
    mode,
    title: b.title,
    tagline: b.tagline,
    cloth: cat.cloth,
    ink: cat.ink,
    accent: shade(cat.cloth, 0.85),
    ribbon: shade(cat.cloth, 0.6),
    tape: shade(cat.cloth, 1.25),
    table: "#e7dccb",
    titleSize,
    recipientLabel: RECIPIENT_LABEL[b.category] ?? "",
    logo: pathToFileURL(path.join(ROOT, "assets", "pdf", lightInk ? "logo-light.png" : "logo.png")).href,
    chapter: sample.section,
    question: sample.prompt,
    answer: sample.answer,
    linesH: 420,
    date: "12 / 3 / 2026",
    chapter2: photos?.title ?? second.title,
    question2: photos ? (photos.intro ?? "Pegá aquí tus fotos favoritas.") : second.prompts[0],
    photoCaption: ({ parejas: "Nosotros, 2019", amigos: "Córdoba, 2008", hijos: "Tu primer cumple", hermanos: "Vacaciones, 1994" } as Record<string, string>)[b.category] ?? "Mar del Plata, 1979",
  };
}

const only = process.argv.slice(2);
const books = only.length ? SEED_BOOKS.filter((b) => only.includes(b.slug)) : SEED_BOOKS;
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
for (const b of books) {
  for (const mode of ["tapa", "abierto"] as const) {
    const data = dataFor(b, mode);
    await page.goto(`${SCENE}?k=${b.slug}-${mode}#${encodeURIComponent(JSON.stringify(data))}`);
    await page.waitForSelector("body[data-ready='1']");
    await page.waitForTimeout(150);
    const png = path.join(TMP, `${b.slug}-${mode}.png`);
    await page.screenshot({ path: png });
    // PNG → WebP con Pillow (calidad fotográfica, ~60-120 KB)
    execFileSync("python3", ["-c", `from PIL import Image; Image.open(${JSON.stringify(png)}).convert("RGB").save(${JSON.stringify(path.join(OUT, `${b.slug}-${mode}.webp`))}, "WEBP", quality=84, method=6)`]);
  }
  console.log("listo", b.slug);
}
await browser.close();
fs.rmSync(TMP, { recursive: true, force: true });

// Índice de mockups disponibles
const manifest: Record<string, { tapa: string; abierto: string }> = {};
for (const b of SEED_BOOKS) {
  if (fs.existsSync(path.join(OUT, `${b.slug}-tapa.webp`))) manifest[b.slug] = { tapa: `/mockups/${b.slug}-tapa.webp`, abierto: `/mockups/${b.slug}-abierto.webp` };
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Mockups: ${Object.keys(manifest).length}`);
