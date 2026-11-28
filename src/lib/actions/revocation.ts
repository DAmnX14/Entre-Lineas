"use server";

import { z } from "zod";
import { BRAND, LEGAL } from "../brand";
import { createRevocation, queueEmail } from "../repo";
import { notifyStore } from "../payments";

export type RevocationState = { code?: string; error?: string } | undefined;

export async function requestRevocation(_: RevocationState, form: FormData): Promise<RevocationState> {
  const parsed = z
    .object({
      orderNumber: z.string().trim().min(3, "Escribí el número de pedido. Lo encontrás en el correo de confirmación (empieza con EL-)."),
      name: z.string().trim().min(2, "Escribí tu nombre y apellido."),
      email: z.email("Revisá el correo electrónico."),
      phone: z.string().trim().max(40).optional(),
      reason: z.string().trim().max(1000).optional(),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;
  const { code, order } = createRevocation(d);

  queueEmail(
    d.email,
    `Recibimos tu solicitud de arrepentimiento · ${code}`,
    [
      `Hola ${d.name}, recibimos tu solicitud de arrepentimiento para el pedido ${d.orderNumber.toUpperCase()}.`,
      `Tu código de trámite es: ${code}`,
      `Te vamos a contactar dentro de las 24 horas hábiles para coordinar la devolución. Los gastos de devolución corren por nuestra cuenta.`,
      `Si tenés dudas, respondé este correo o escribinos por WhatsApp.`,
    ].join("\n\n"),
  );
  notifyStore(
    `Arrepentimiento ${code} · pedido ${d.orderNumber.toUpperCase()}`,
    [
      `${d.name} (${d.email}${d.phone ? `, ${d.phone}` : ""}) pidió arrepentirse del pedido ${d.orderNumber.toUpperCase()}.`,
      order ? `Pedido encontrado: ${order.number}, ${order.items.map((i) => `${i.qty} × ${i.title} (${i.format})`).join(", ")}.` : "Atención: no encontramos un pedido con ese número. Revisalo con el cliente.",
      d.reason ? `Motivo: ${d.reason}` : "Sin motivo indicado.",
      `Tenés que contactar al cliente dentro de las 24 horas. Plazo legal para arrepentirse: ${LEGAL.revocationDays} días corridos.`,
      `${BRAND.siteUrl}/admin/mensajes`,
    ].join("\n\n"),
  );
  return { code };
}
