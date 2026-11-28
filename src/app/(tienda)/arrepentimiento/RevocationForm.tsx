"use client";

import { useActionState } from "react";
import { requestRevocation, type RevocationState } from "@/lib/actions/revocation";

export function RevocationForm() {
  const [state, action, pending] = useActionState<RevocationState, FormData>(requestRevocation, undefined);
  if (state?.code)
    return (
      <div role="status" className="rounded-xl bg-cream p-6">
        <p className="text-xl">Recibimos tu solicitud.</p>
        <p className="mt-3">Tu código de trámite es:</p>
        <p className="mt-1 font-mono text-2xl font-semibold tracking-wide text-clay-deep">{state.code}</p>
        <p className="mt-4 text-sm text-ink-soft">Te lo enviamos también por correo. Te contactamos dentro de las 24 horas hábiles para coordinar la devolución.</p>
      </div>
    );
  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="orderNumber">Número de pedido</label>
          <input id="orderNumber" name="orderNumber" required placeholder="EL-001001" className="field uppercase placeholder:normal-case" />
        </div>
        <div>
          <label className="label" htmlFor="name">Nombre y apellido</label>
          <input id="name" name="name" required autoComplete="name" className="field" />
        </div>
        <div>
          <label className="label" htmlFor="email">Correo electrónico</label>
          <input id="email" name="email" type="email" required autoComplete="email" className="field" />
        </div>
        <div>
          <label className="label" htmlFor="phone">Teléfono <span className="font-normal text-ink-soft">(opcional)</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="reason">Motivo <span className="font-normal text-ink-soft">(opcional, no hace falta explicar)</span></label>
        <textarea id="reason" name="reason" maxLength={1000} className="field min-h-24" />
      </div>
      {state?.error && <p role="alert" className="rounded-lg bg-rose/60 p-3 text-sm">{state.error}</p>}
      <button className="btn btn-primary" disabled={pending}>{pending ? "Enviando…" : "Enviar solicitud de arrepentimiento"}</button>
    </form>
  );
}
