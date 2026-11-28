import { LEGAL } from "@/lib/brand";

/** Estructura común de las páginas legales: título, fecha y secciones numeradas. */
export function LegalPage({ title, intro, children }: { title: string; intro?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 pb-24 sm:px-6 lg:pt-14">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-ink-soft">Última actualización: {LEGAL.updated}</p>
      {intro && <div className="mt-6 text-lg text-ink-soft">{intro}</div>}
      <div className="mt-10 space-y-10 [counter-reset:sec] [&_h2]:text-2xl [&_h2]:before:mr-3 [&_h2]:before:text-clay [&_h2]:before:[content:counter(sec)] [&_h2]:[counter-increment:sec] [&_li]:mt-1.5 [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </div>
  );
}
