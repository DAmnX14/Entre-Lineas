/**
 * Genera las piezas gráficas para redes en marketing/imagenes/.
 * Uso:  npx tsx scripts/marketing/generate.mts
 * Requiere Playwright con Chromium (ver scripts/mockups/generate.mts).
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright") as typeof import("playwright");

const ROOT = path.resolve(import.meta.dirname, "../..");
const OUT = path.join(ROOT, "marketing", "imagenes");
const TEMPLATE = pathToFileURL(path.join(import.meta.dirname, "post.html")).href;
const file = (p: string) => pathToFileURL(path.join(ROOT, p)).href;
const mock = (slug: string, kind: "tapa" | "abierto" = "tapa") => file(`public/mockups/${slug}-${kind}.webp`);

/** Dirección que aparece en las piezas. Cambiala cuando tengas dominio propio. */
const URL = process.env.MARKETING_URL ?? "entre-lineas.up.railway.app";
const base = { url: URL, logo: file("assets/pdf/logo.png"), logoLight: file("assets/pdf/logo-light.png") };
const FEED = { w: 1080, h: 1350 };
const STORY = { w: 1080, h: 1920 };

const QUESTIONS = [
  ["Cuando te convertiste en mamá", "¿Cómo eligieron mi nombre?", "Tu papá quería Lucía y yo quería Clara…"],
  ["Tu infancia", "¿Qué olor te lleva directo a tu infancia?", ""],
  ["Tus primeros amores", "¿Te acordás de tu primer amor? ¿Cómo empezó?", ""],
  ["Lo que nunca me contaste", "¿Qué te animaste a hacer que yo ni me imagino?", ""],
  ["Tus sueños pendientes", "¿Hay algún sueño pendiente que podamos cumplir juntas?", ""],
];

const PIECES: { name: string; size: { w: number; h: number }; data: Record<string, unknown> }[] = [
  { name: "01-lanzamiento", size: FEED, data: { type: "lanzamiento", photo: mock("mama-contame-tu-historia") } },
  {
    name: "02-navidad",
    size: FEED,
    data: { type: "navidad", photos: [mock("abuela-contame-tu-historia"), mock("mama-contame-tu-historia"), mock("papa-contame-tu-historia")] },
  },
  { name: "03-carrusel-mama-1", size: FEED, data: { type: "carrusel-portada", title: "5 preguntas que nunca le hiciste a tu mamá", sub: "(y que te encantaría escuchar)" } },
  ...QUESTIONS.map(([section, question, answer], i) => ({
    name: `03-carrusel-mama-${i + 2}`,
    size: FEED,
    data: { type: "carrusel-pregunta", n: i + 1, total: QUESTIONS.length, section, question, answer },
  })),
  {
    name: "03-carrusel-mama-7",
    size: FEED,
    data: {
      type: "carrusel-cta",
      photo: mock("mama-contame-tu-historia", "abierto"),
      title: "«Mamá, contame tu historia» tiene 79 preguntas como estas.",
      sub: "Ella las responde con su letra. Vos te quedás con su historia para siempre.",
      cta: "Regalar esta historia",
    },
  },
  {
    name: "04-producto-abuela",
    size: FEED,
    data: {
      type: "producto",
      photo: mock("abuela-contame-tu-historia", "abierto"),
      kicker: "Para la abuela",
      title: "Abuela, contame tu historia",
      sub: "Sus raíces, sus recetas y cómo era el mundo cuando era joven. Con árbol familiar para completar juntos.",
      price: "Libro $35.000 · PDF $7.000",
    },
  },
  {
    name: "05-producto-pareja",
    size: FEED,
    data: {
      type: "producto",
      photo: mock("nuestra-historia-de-amor", "abierto"),
      kicker: "Para tu pareja",
      title: "Nuestra historia de amor",
      sub: "El día que se conocieron, la primera cita, sus canciones y todo lo que quieren vivir. Para completar de a dos.",
      price: "Libro $35.000 · PDF $7.000",
    },
  },
  {
    name: "06-producto-papa",
    size: FEED,
    data: {
      type: "producto",
      photo: mock("papa-contame-tu-historia", "abierto"),
      kicker: "Para papá",
      title: "Papá, contame tu historia",
      sub: "Preguntas simples para que hasta el papá de pocas palabras se anime a contar su vida.",
      price: "Libro $35.000 · PDF $7.000",
    },
  },
  { name: "07-pdf-ultimo-momento", size: FEED, data: { type: "pdf", photo: mock("las-historias-de-mama", "abierto") } },
  { name: "story-01-fecha-navidad", size: STORY, data: { type: "story-fecha", date: "15 de diciembre", photo: mock("abuelo-contame-tu-historia") } },
  { name: "story-02-encuesta", size: STORY, data: { type: "story-encuesta" } },
  {
    name: "story-03-pack-familia",
    size: STORY,
    data: {
      type: "story-pack",
      photos: ["mama-contame-tu-historia", "papa-contame-tu-historia", "abuela-contame-tu-historia", "abuelo-contame-tu-historia"].map((s) => mock(s)),
    },
  },
  { name: "story-04-pdf", size: STORY, data: { type: "story-pdf", photo: mock("mama-escribi-tus-recuerdos", "abierto") } },
];

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const p of PIECES) {
  const page = await browser.newPage({ viewport: { width: p.size.w, height: p.size.h }, deviceScaleFactor: 1 });
  await page.goto(`${TEMPLATE}?k=${p.name}#${encodeURIComponent(JSON.stringify({ ...base, ...p.size, ...p.data }))}`);
  await page.waitForSelector("body[data-ready='1']");
  await page.screenshot({ path: path.join(OUT, `${p.name}.jpg`), type: "jpeg", quality: 90 });
  await page.close();
  console.log("listo", p.name);
}
await browser.close();
