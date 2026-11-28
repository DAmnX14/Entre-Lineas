import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL } from "@/lib/brand";
import { RevocationForm } from "./RevocationForm";

export const metadata: Metadata = { title: "Botón de arrepentimiento" };

export default function RevocationPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-12 px-4 pt-10 pb-24 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:pt-14">
      <div>
        <h1 className="text-4xl sm:text-5xl">Botón de arrepentimiento</h1>
        <p className="mt-4 text-ink-soft">
          Tenés {LEGAL.revocationDays} días corridos desde que recibiste tu compra para arrepentirte, sin dar explicaciones. Completá el formulario y te enviamos un código de trámite.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-ink-soft">
          <li>No necesitás tener una cuenta.</li>
          <li>Los gastos de devolución corren por nuestra cuenta.</li>
          <li>El libro tiene que estar sin uso y en las mismas condiciones en que lo recibiste.</li>
          <li>
            Los PDF ya descargados y los libros personalizados con tu dedicatoria pueden estar exceptuados. Igual podés iniciar el trámite y lo analizamos.
          </li>
        </ul>
        <p className="mt-6 text-sm">
          Más información en los <Link className="link" href="/terminos">Términos y condiciones</Link>.
        </p>
      </div>
      <RevocationForm />
    </div>
  );
}
