import Link from "next/link";
import { BRAND, LEGAL, LOGO } from "@/lib/brand";
import { CATEGORIES } from "@/lib/content/taxonomy";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-cream/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO.light} alt={`${BRAND.name}: ${BRAND.tagline}`} width={1000} height={487} className="w-full max-w-[17rem]" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">{BRAND.description}</p>
          <div className="mt-6 flex gap-4 text-sm">
            {(
              [
                ["Instagram", BRAND.social.instagram],
                ["TikTok", BRAND.social.tiktok],
                ["Facebook", BRAND.social.facebook],
                ["Pinterest", BRAND.social.pinterest],
              ] as const
            )
              .filter(([, href]) => href)
              .map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {label}
                </a>
              ))}
          </div>
        </div>
        <div>
          <p className="mb-3 font-semibold text-cream">Libros</p>
          <ul className="space-y-2 text-sm">
            {Object.entries(CATEGORIES).map(([k, c]) => (
              <li key={k}>
                <Link href={`/libros?categoria=${k}`} className="hover:text-white">{c.plural}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold text-cream">Comprar</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/packs" className="hover:text-white">Packs de regalo</Link></li>
            <li><Link href="/como-funciona" className="hover:text-white">Cómo funciona</Link></li>
            <li><Link href="/preguntas-frecuentes" className="hover:text-white">Envíos y preguntas frecuentes</Link></li>
            <li><Link href="/cuenta" className="hover:text-white">Mis pedidos y descargas</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold text-cream">Hablemos</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/contacto" className="hover:text-white">Contacto</Link></li>
            <li><a href={`https://wa.me/${BRAND.whatsapp}`} className="hover:text-white">WhatsApp</a></li>
            <li><a href={`mailto:${BRAND.email}`} className="hover:text-white">{BRAND.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-cream/60 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND.name}
            {LEGAL.cuit && ` · CUIT ${LEGAL.cuit}`}. Precios finales en pesos argentinos.
          </p>
          <nav aria-label="Información legal" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/arrepentimiento" className="rounded-full border border-cream/40 px-3 py-1.5 font-semibold text-cream hover:bg-cream hover:text-ink">
              Botón de arrepentimiento
            </Link>
            <Link href="/terminos" className="hover:text-white">Términos y condiciones</Link>
            <Link href="/privacidad" className="hover:text-white">Política de privacidad</Link>
            <a href={LEGAL.consumerComplaintsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Defensa de las y los consumidores. Para reclamos ingrese aquí
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
