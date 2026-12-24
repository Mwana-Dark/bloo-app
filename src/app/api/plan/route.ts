import {
  URL_PATTERN,
  allowedOrigin,
  clientIp,
  escapeHtml,
  methodNotAllowed,
  rateLimited,
  relaisConfigure,
  relayer,
  sendEmail,
} from "@/lib/server/envoi";
import { MIN_FILL_MS, isValidEmail } from "@/lib/funnel";

/* ------------------------------------------------------------------ */
/*  Formulaire de l'accueil (automatisation) : « Recevoir mon plan     */
/*  gratuit ». Le serveur revalide tout. Si la demande n'a pas pu être */
/*  transmise, il répond 502 : la page le dit au visiteur et lui donne */
/*  l'adresse e-mail, aucune demande n'est perdue en silence.          */
/* ------------------------------------------------------------------ */

const FORMULES: Record<string, string> = {
  une: "1 tâche, 190 €",
  trois: "3 tâches qui s'enchaînent, 490 €",
  systeme: "Un assistant complet, dès 990 €",
};

function notificationHtml(rows: [string, string][], tache: string): string {
  const list = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#535e8a;font-size:13px;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:6px 0;color:#141d49;font-size:15px;font-weight:600">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  return `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;padding:24px">
    <h1 style="margin:0 0 16px;color:#141d49;font-size:22px;line-height:1.25">Demande de plan gratuit</h1>
    <p style="margin:0 0 20px;padding:14px 16px;background:#f3f5fb;border-radius:10px;color:#141d49;font-size:16px;line-height:1.55;white-space:pre-wrap">${escapeHtml(tache)}</p>
    <table style="border-collapse:collapse;width:100%">${list}</table>
    <p style="margin:24px 0 0;color:#535e8a;font-size:12px">Envoyé depuis getbloo.fr. Répondre à cet e-mail écrit directement au visiteur.</p>
  </div>`;
}

const CONFIRMATION = `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#141d49;font-size:16px;line-height:1.6">
    <p style="margin:0 0 14px">Bonjour,</p>
    <p style="margin:0 0 14px">Votre demande est bien arrivée. Je la lis moi-même, puis je vous envoie le plan : les étapes, ce qui reste entre vos mains, et le prix.</p>
    <p style="margin:0 0 14px">Il est gratuit et il est à vous, même si vous en restez là. Si vous avez oublié un détail, répondez simplement à cet e-mail.</p>
    <p style="margin:0">Kylian Haidar<br>BLOO, getbloo.fr</p>
  </div>`;

/* Le relais met jusqu'à une dizaine de secondes à répondre. */
export const maxDuration = 30;

export async function POST(request: Request) {
  if (!allowedOrigin(request)) {
    return Response.json({ error: "forbidden_origin" }, { status: 403 });
  }
  if (rateLimited(clientIp(request))) {
    return Response.json({ error: "too_many_requests" }, { status: 429 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) {
    return Response.json({ error: "payload_too_large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

  const tache = str(body.tache, 2000);
  const outils = str(body.outils, 300);
  const email = str(body.email, 254);

  /* Pièges à robots : réponse normale, rien n'est envoyé. */
  const duree = typeof body.duree === "number" ? body.duree : 0;
  if (str(body.site, 200) || duree < MIN_FILL_MS || (`${tache} ${outils}`.match(URL_PATTERN) ?? []).length > 3) {
    console.warn("[plan] soumission écartée");
    return Response.json({ ok: true });
  }
  if (tache.length < 10 || !isValidEmail(email) || body.accord !== true) {
    return Response.json({ error: "invalid_fields" }, { status: 400 });
  }

  const formule =
    typeof body.formule === "string" && Object.prototype.hasOwnProperty.call(FORMULES, body.formule)
      ? FORMULES[body.formule]
      : "";

  if (relaisConfigure()) {
    const relais = await relayer({
      sujet: `Plan gratuit : ${tache.replace(/\s+/g, " ").slice(0, 60)}`,
      texte: [
        "Nouvelle demande de plan gratuit sur getbloo.fr",
        tache,
        `Outils : ${outils || "non précisés"}\nFormule : ${formule || "pas encore choisie"}\nSuivi à 99 € par mois : ${body.suivi === true ? "oui" : "non"}`,
      ].join("\n\n"),
      email,
    });
    if (relais.ok) return Response.json({ ok: true });
    console.error("[plan] relais en échec", relais.error);
  }

  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;
  if (!to || !from) {
    console.error("[plan] envoi non configuré (LEAD_TO_EMAIL / LEAD_FROM_EMAIL)");
    return Response.json({ error: "not_configured" }, { status: 502 });
  }

  const notification = await sendEmail({
    from,
    to,
    replyTo: email,
    subject: `Plan gratuit : ${tache.replace(/\s+/g, " ").slice(0, 60)}`,
    html: notificationHtml(
      [
        ["E-mail", email],
        ["Outils", outils || "non précisés"],
        ["Formule", formule || "pas encore choisie"],
        ["Suivi à 99 €", body.suivi === true ? "oui" : "non"],
        ["Reçu le", new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" })],
      ],
      tache,
    ),
  });
  if (!notification.ok) {
    console.error("[plan] demande non transmise", notification.error);
    return Response.json({ error: "not_delivered" }, { status: 502 });
  }

  const confirmation = await sendEmail({
    from,
    to: email,
    replyTo: to,
    subject: "Votre demande est bien arrivée",
    html: CONFIRMATION,
  });
  if (!confirmation.ok) console.error("[plan] confirmation non délivrée", confirmation.error);

  return Response.json({ ok: true });
}

/* Toute autre méthode reçoit un 405 explicite plutôt qu'un silence. */
export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
