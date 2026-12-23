import { SITE_URL } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  Anti-spam, en plus du piège (champ caché) et du délai minimal :    */
/*  - origine : seules les pages du site peuvent poster ;             */
/*  - débit : 5 demandes par adresse IP et par heure (mémoire de       */
/*    l'instance, imparfait sur plusieurs instances mais suffisant     */
/*    contre un robot qui insiste) ;                                   */
/*  - contenu : un message bourré de liens est écarté en silence.      */
/* ------------------------------------------------------------------ */

const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

export function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

export function allowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).hostname;
    const site = new URL(SITE_URL).hostname;
    return (
      host === site ||
      host === `www.${site}` ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.endsWith(".vercel.app") ||
      /^(192\.168|10)\.\d+\.\d+\.\d+$/.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(host)
    );
  } catch {
    return false;
  }
}

export const URL_PATTERN = /(https?:\/\/|www\.)/gi;

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Neutralise le HTML avant insertion dans le corps de l'email. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type SendResult = { ok: boolean; error?: string };

export async function sendEmail(payload: {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  html: string;
}): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { ok: false, error: "RESEND_API_KEY absente" };

  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: payload.from,
        to: [payload.to],
        subject: payload.subject,
        html: payload.html,
        ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      return { ok: false, error: `Resend ${res.status} ${detail.slice(0, 300)}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "échec réseau" };
  }
}

/** Relais gratuit : le CRM (Google Apps Script) envoie la demande à contact@getbloo.fr.
    PLAN_RELAIS vaut « adresse|jeton » et n'existe que dans Vercel (ce dépôt est public).
    Le jeton ne permet que cet envoi. Posé par outils/brancher_formulaire.py. */
export function relaisConfigure(): boolean {
  return Boolean(process.env.PLAN_RELAIS?.includes("|"));
}

export async function relayer(demande: { sujet: string; texte: string; email: string }): Promise<SendResult> {
  const [adresse, jeton] = (process.env.PLAN_RELAIS ?? "").trim().split("|");
  if (!adresse || !jeton) return { ok: false, error: "PLAN_RELAIS absent ou incomplet" };

  try {
    /* Google répond par une redirection vers le résultat : fetch la suit. */
    const res = await fetch(adresse, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "site_demande", token: jeton, ...demande }),
      signal: AbortSignal.timeout(20_000),
    });
    const reponse = (await res.json().catch(() => null)) as { ok?: boolean; erreur?: string } | null;
    return reponse?.ok === true ? { ok: true } : { ok: false, error: `relais ${res.status} ${reponse?.erreur ?? "réponse illisible"}` };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "échec réseau" };
  }
}

export function methodNotAllowed() {
  return Response.json(
    { error: "method_not_allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "inconnue"
  );
}
