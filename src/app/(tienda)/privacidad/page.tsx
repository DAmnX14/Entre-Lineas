import type { Metadata } from "next";
import { BRAND, LEGAL } from "@/lib/brand";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Política de privacidad"
      intro={<p>Cuidamos los datos que nos confiás. Acá te contamos qué datos usamos, para qué y cómo podés pedir que los modifiquemos o los borremos.</p>}
    >
      <section>
        <h2>Responsable</h2>
        <p>
          El responsable de los datos es {LEGAL.owner}, titular de {BRAND.name}
          {LEGAL.cuit && ` (CUIT ${LEGAL.cuit})`}
          {LEGAL.address && `, con domicilio en ${LEGAL.address}`}. Para cualquier consulta sobre tus datos escribinos a <a className="link" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
        </p>
      </section>

      <section>
        <h2>Qué datos usamos</h2>
        <ul>
          <li><strong>Para tu pedido:</strong> nombre, correo, teléfono, DNI (opcional), dirección de envío y datos de facturación.</li>
          <li><strong>Para personalizar tu regalo:</strong> los nombres, la dedicatoria, la ocasión y la fecha que escribas.</li>
          <li><strong>Si creás una cuenta:</strong> tu nombre, tu correo y tu contraseña, que guardamos cifrada.</li>
          <li><strong>Si te suscribís al newsletter:</strong> tu correo.</li>
          <li><strong>Si nos escribís:</strong> lo que nos cuentes en el formulario de contacto, de arrepentimiento o por WhatsApp.</li>
        </ul>
        <p>No guardamos los datos de tu tarjeta: los procesa Mercado Pago.</p>
      </section>

      <section>
        <h2>Para qué los usamos</h2>
        <ul>
          <li>Preparar, enviar y facturar tu pedido, y entregarte los archivos digitales.</li>
          <li>Avisarte el estado de tu pedido y responder tus consultas.</li>
          <li>Enviarte novedades y descuentos, solo si te suscribiste. Podés darte de baja cuando quieras.</li>
          <li>Cumplir obligaciones legales, contables e impositivas.</li>
        </ul>
        <p>No vendemos ni alquilamos tus datos.</p>
      </section>

      <section>
        <h2>Con quién los compartimos</h2>
        <p>Solo con quienes necesitamos para darte el servicio, y únicamente los datos necesarios:</p>
        <ul>
          <li>Mercado Pago, para procesar el pago.</li>
          <li>El correo o la empresa de transporte, para entregar tu pedido.</li>
          <li>Nuestros proveedores de alojamiento web y de envío de correos electrónicos.</li>
          <li>Organismos públicos, cuando la ley lo exija.</li>
        </ul>
      </section>

      <section>
        <h2>Cookies y almacenamiento en tu navegador</h2>
        <p>
          Usamos una cookie para mantener tu sesión iniciada, y el almacenamiento de tu navegador para recordar tu carrito y tus favoritos. No usamos cookies de publicidad ni de seguimiento de terceros.
        </p>
      </section>

      <section>
        <h2>Cuánto tiempo los guardamos</h2>
        <p>
          Guardamos los datos de los pedidos durante el tiempo que exigen las normas contables e impositivas. Los datos de tu cuenta y del newsletter, hasta que nos pidas borrarlos.
        </p>
      </section>

      <section>
        <h2>Tus derechos</h2>
        <p>
          Podés pedir acceso, rectificación, actualización o supresión de tus datos escribiendo a{" "}
          <a className="link" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>. El acceso es gratuito a intervalos no inferiores a seis meses, salvo que acredites un interés legítimo (Ley 25.326, artículo 14, inciso 3). Respondemos dentro de los plazos legales.
        </p>
        <p className="rounded-lg bg-cream p-4 text-sm">
          La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.
        </p>
      </section>

      <section>
        <h2>Seguridad</h2>
        <p>
          El sitio funciona con conexión cifrada (https), las contraseñas se guardan cifradas y el acceso al panel de administración está restringido. Ningún sistema es infalible, pero tomamos medidas razonables para proteger tu información.
        </p>
      </section>

      <section>
        <h2>Cambios en esta política</h2>
        <p>Si la cambiamos, publicamos la nueva versión en esta página con su fecha de actualización.</p>
      </section>
    </LegalPage>
  );
}
