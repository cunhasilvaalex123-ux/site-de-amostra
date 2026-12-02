import "server-only";
import { db } from "./db";

/**
 * Notifications. Every notification is recorded. It is only marked "enviada" when a real provider
 * accepted it; without configuration it is stored as "nao_configurado" (never simulated).
 *
 * E-mail provider: Resend HTTP API, enabled by RESEND_API_KEY + NOTIFY_FROM.
 * Team recipient: TEAM_EMAIL.
 */

type Audience = "equipe" | "cliente";

export type NotifyInput = {
  requestId: number | null;
  audience: Audience;
  event: string;
  to: string | null;
  subject: string;
  body: string;
};

export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_FROM);
}

async function sendEmail(to: string, subject: string, text: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.NOTIFY_FROM, to: [to], subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}: ${(await res.text()).slice(0, 300)}` };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function notify(n: NotifyInput) {
  const to = n.audience === "equipe" ? process.env.TEAM_EMAIL ?? null : n.to;
  let status: "enviada" | "falhou" | "nao_configurado" = "nao_configurado";
  let error: string | null = null;
  if (emailConfigured() && to) {
    const r = await sendEmail(to, n.subject, n.body);
    status = r.ok ? "enviada" : "falhou";
    error = r.error ?? null;
  } else {
    error = !emailConfigured() ? "Provedor de e-mail não configurado (RESEND_API_KEY, NOTIFY_FROM)." : "Destinatário não configurado (TEAM_EMAIL).";
  }
  db()
    .prepare(
      "INSERT INTO notifications (request_id, audience, event, channel, recipient, subject, body, status, error) VALUES (?, ?, ?, 'email', ?, ?, ?, ?, ?)",
    )
    .run(n.requestId, n.audience, n.event, to, n.subject, n.body, status, error);
  return status;
}
