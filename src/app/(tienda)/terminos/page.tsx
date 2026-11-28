import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, COMMERCE, LEGAL } from "@/lib/brand";
import { LegalPage } from "@/components/LegalPage";
import { money } from "@/lib/format";

export const metadata: Metadata = { title: "Términos y condiciones" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Términos y condiciones"
      intro={<p>Estas condiciones explican cómo funciona la compra en {BRAND.name}. Al hacer un pedido, las aceptás. Si algo no queda claro, escribinos antes de comprar.</p>}
    >
      <section>
        <h2>Quiénes somos</h2>
        <p>
          {BRAND.name} es una tienda online de libros para completar con recuerdos, a cargo de {LEGAL.owner}
          {LEGAL.cuit && `, CUIT ${LEGAL.cuit}`}
          {LEGAL.address && `, con domicilio en ${LEGAL.address}`}. Contacto: <a className="link" href={`mailto:${BRAND.email}`}>{BRAND.email}</a> y{" "}
          <a className="link" href={`https://wa.me/${BRAND.whatsapp}`}>WhatsApp</a>.
        </p>
      </section>

      <section>
        <h2>Productos</h2>
        <ul>
          <li><strong>Libro físico:</strong> libro impreso de tapa dura para completar a mano. Las imágenes de la tienda son ilustrativas; los colores pueden variar levemente según la pantalla y el lote de impresión.</li>
          <li><strong>PDF digital:</strong> archivo para descargar, imprimir en casa o completar en tablet, de uso personal y familiar.</li>
          <li><strong>Packs:</strong> combinaciones de libros con descuento. El descuento aplica solo si se compran juntos.</li>
        </ul>
      </section>

      <section>
        <h2>Precios y pagos</h2>
        <p>Los precios están expresados en pesos argentinos y son precios finales. Pueden cambiar sin aviso, pero respetamos el precio vigente al momento de confirmar tu pedido.</p>
        <p>
          Aceptamos pagos con Mercado Pago (tarjetas, cuotas, dinero en cuenta y efectivo) y transferencia bancaria, con {COMMERCE.bankTransfer.discountPercent}% de descuento. Los pagos con tarjeta los procesa Mercado Pago: nosotros no vemos ni guardamos los datos de tu tarjeta. Los pedidos por transferencia se confirman al acreditarse el pago; si no se acredita en 48 horas, el pedido puede cancelarse.
        </p>
      </section>

      <section>
        <h2>Personalización</h2>
        <p>
          La dedicatoria, los nombres y los demás datos de personalización se imprimen tal como los escribís. Revisalos antes de confirmar: no corregimos ortografía ni contenido. No imprimimos textos ofensivos, discriminatorios o que infrinjan derechos de terceros.
        </p>
      </section>

      <section>
        <h2>Envíos</h2>
        <p>
          Enviamos a todo el país a domicilio o a sucursal del correo, o podés retirar sin cargo. Despachamos dentro de las 24 a 48 horas hábiles de acreditado el pago; los plazos del correo son estimados y dependen de la zona. El costo se calcula en el checkout con tu código postal. El envío es sin cargo en compras desde {money(COMMERCE.freeShippingFrom)}.
        </p>
        <p>Verificá que la dirección sea correcta. Si el paquete vuelve por un error en la dirección o porque nadie lo recibió, el nuevo envío tiene costo.</p>
      </section>

      <section>
        <h2>Productos digitales</h2>
        <p>
          Al confirmarse el pago, el PDF queda disponible en la página de tu pedido y te lo enviamos por correo. Cada enlace funciona {COMMERCE.pdfLinkDays} días y hasta {COMMERCE.pdfMaxDownloads} descargas; si vence, podés generar uno nuevo desde tu pedido. El archivo es para uso personal y familiar: no está permitido revenderlo, compartirlo públicamente ni distribuirlo.
        </p>
      </section>

      <section>
        <h2>Derecho de arrepentimiento</h2>
        <p>
          Podés arrepentirte de tu compra dentro de los {LEGAL.revocationDays} días corridos desde que recibiste el producto o desde la compra, lo que ocurra último, sin dar explicaciones (artículo 34 de la Ley 24.240 y artículo 1110 del Código Civil y Comercial). Hacelo desde el <Link className="link" href="/arrepentimiento">Botón de arrepentimiento</Link>: te enviamos un código de trámite y te contactamos para coordinar. El producto tiene que estar sin uso y en las mismas condiciones en que lo recibiste. Los gastos de devolución corren por nuestra cuenta.
        </p>
        <p>
          Según el artículo 1116 del Código Civil y Comercial, este derecho puede no aplicar a los archivos digitales que ya fueron descargados y a los productos personalizados con los datos que indicaste (por ejemplo, con tu dedicatoria impresa). Igual podés iniciar el trámite y lo analizamos caso por caso.
        </p>
      </section>

      <section>
        <h2>Cambios y garantía</h2>
        <p>
          Si tu libro llega con un defecto de impresión o encuadernación, o dañado por el transporte, escribinos dentro de los 30 días con una foto y lo reemplazamos sin costo. Si el PDF tiene un problema, te enviamos un archivo nuevo.
        </p>
      </section>

      <section>
        <h2>Cupones y promociones</h2>
        <p>Los cupones tienen las condiciones que se indican en cada uno (monto mínimo, vigencia y cantidad de usos), no son acumulables entre sí y no se pueden canjear por dinero.</p>
      </section>

      <section>
        <h2>Cuenta</h2>
        <p>Podés comprar sin crear una cuenta. Si creás una, sos responsable de cuidar tu contraseña. Podés pedirnos que la eliminemos cuando quieras.</p>
      </section>

      <section>
        <h2>Propiedad intelectual</h2>
        <p>
          Los textos, las preguntas, el diseño de los libros, el logo y el contenido de este sitio pertenecen a {BRAND.name} y están protegidos por la Ley 11.723. Lo que escribas en tu libro es tuyo.
        </p>
      </section>

      <section>
        <h2>Cambios en estas condiciones y ley aplicable</h2>
        <p>
          Podemos actualizar estos términos; la versión vigente es la publicada en esta página al momento de tu compra. Se rigen por las leyes de la República Argentina. Para reclamos, también podés dirigirte a{" "}
          <a className="link" href={LEGAL.consumerComplaintsUrl} target="_blank" rel="noopener noreferrer">Defensa de las y los consumidores</a>.
        </p>
      </section>
    </LegalPage>
  );
}
