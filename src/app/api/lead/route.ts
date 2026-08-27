import {
  BUDGETS,
  MAX_DESCRIPTION,
  MIN_FILL_MS,
  NEEDS,
  PROFILES,
  isBudgetId,
  isNeedId,
  isProfileId,
  isValidEmail,
  isValidFirstName,
  isValidPhone,
  labelOf,
  recommendOffer,
  type Lead,
} from "@/lib/funnel";
import { OFFERS } from "@/lib/offers";

/* ------------------------------------------------------------------ */
/*  Réception des demandes du tunnel.                                 */
/*                                                                    */
/*  Le serveur revalide tout : le navigateur peut être contourné, ses  */
/*  contrôles ne sont qu'un confort d'usage. La recommandation est     */
/*  recalculée ici, jamais lue depuis la requête.                      */
/*                                                                    */
/*  Les clés vivent dans l'environnement serveur. Aucune variable      */
/*  `NEXT_PUBLIC_` n'est utilisée : rien ne peut atteindre le bundle.  */
/* ------------------------------------------------------------------ */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Neutralise le HTML avant insertion dans le corps de l'email. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type SendResult = { ok: boolean; error?: string };

async function sendEmail(payload: {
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

/* Mise en forme verticale : ce message se lit surtout depuis un
   téléphone, en diagonale, entre deux rendez-vous. */
function notificationHtml(lead: Lead): string {
  const rows: [string, string][] = [
    ["Prénom", lead.firstName],
    ["Email", lead.email],
    ["Téléphone", lead.phone],
    ["Profil", labelOf(PROFILES, lead.profile)],
    ["Besoin", labelOf(NEEDS, lead.need)],
    ["Budget", labelOf(BUDGETS, lead.budget)],
    ["Recommandation", lead.offerRecommendation],
    ["Provenance", lead.source],
    ["Reçu le", new Date(lead.createdAt).toLocaleString("fr-FR")],
  ];

  const list = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#8c99b8;font-size:13px;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:6px 0;color:#0b1020;font-size:15px;font-weight:600">${escapeHtml(v)}</td></tr>`,
    )
    .join("");

  const description = lead.projectDescription
    ? `<p style="margin:20px 0 0;color:#8c99b8;font-size:13px">Son message</p>
       <p style="margin:6px 0 0;padding:14px 16px;background:#f4f6fb;border-radius:10px;color:#0b1020;font-size:15px;line-height:1.55;white-space:pre-wrap">${escapeHtml(lead.projectDescription)}</p>`
    : `<p style="margin:20px 0 0;color:#b3bdd4;font-size:13px;font-style:italic">Aucun message laissé.</p>`;

  return `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:560px;margin:0 auto;padding:24px">
    <p style="margin:0 0 4px;color:#2e63ff;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700">Nouvelle demande</p>
    <h1 style="margin:0 0 20px;color:#0b1020;font-size:22px;line-height:1.25">${escapeHtml(lead.firstName)} — ${escapeHtml(labelOf(NEEDS, lead.need))}</h1>
    <table style="border-collapse:collapse;width:100%">${list}</table>
    ${description}
    <p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #e4e8f2;color:#b3bdd4;font-size:12px">Envoyé depuis le tunnel de qualification BLOO.</p>
  </div>`;
}

function confirmationHtml(firstName: string): string {
  return `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:520px;margin:0 auto;padding:24px">
    <h1 style="margin:0 0 16px;color:#0b1020;font-size:22px;line-height:1.3">Bien reçu, ${escapeHtml(firstName)}.</h1>
    <p style="margin:0 0 14px;color:#3d4761;font-size:16px;line-height:1.6">Votre demande est arrivée. On la lit en entier, pas en diagonale.</p>
    <p style="margin:0 0 14px;color:#3d4761;font-size:16px;line-height:1.6">On revient vers vous sous 24 heures avec une réponse franche : ce qu'on ferait, comment, et à quel niveau de budget.</p>
    <p style="margin:0;color:#3d4761;font-size:16px;line-height:1.6">D'ici là, rien à faire de votre côté.</p>
    <p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #e4e8f2;color:#8c99b8;font-size:13px">BLOO</p>
  </div>`;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const str = (v: unknown, max = 200) =>
    typeof v === "string" ? v.trim().slice(0, max) : "";

  /* Pièges à robots. On répond 200 pour ne pas leur indiquer ce qui a
     échoué, mais rien n'est envoyé. */
  const honeypot = str(body.website);
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (honeypot.length > 0 || elapsed < MIN_FILL_MS) {
    console.warn("[lead] soumission écartée", {
      honeypot: honeypot.length > 0,
      elapsedMs: elapsed,
    });
    return Response.json({ ok: true }, { status: 200 });
  }

  const firstName = str(body.firstName, 60);
  const email = str(body.email, 254);
  const phone = str(body.phone, 40);
  const projectDescription = str(body.projectDescription, MAX_DESCRIPTION);
  const { profile, need, budget } = body;

  /*  Un seul test groupé : au-delà, TypeScript sait que les trois
      identifiants appartiennent bien à leur ensemble de valeurs, sans
      qu'on ait à forcer le type. */
  if (
    !isValidFirstName(firstName) ||
    !isValidEmail(email) ||
    !isValidPhone(phone) ||
    !isProfileId(profile) ||
    !isNeedId(need) ||
    !isBudgetId(budget)
  ) {
    const invalid = [
      !isValidFirstName(firstName) && "firstName",
      !isValidEmail(email) && "email",
      !isValidPhone(phone) && "phone",
      !isProfileId(profile) && "profile",
      !isNeedId(need) && "need",
      !isBudgetId(budget) && "budget",
    ].filter((f): f is string => typeof f === "string");

    console.warn("[lead] données rejetées", invalid);
    return Response.json({ error: "invalid_fields", fields: invalid }, { status: 400 });
  }

  /* La provenance n'est retenue que si elle correspond à une offre
     connue : un paramètre d'URL forgé ne pollue pas les statistiques. */
  const rawSource = str(body.source, 40);
  const source = OFFERS.some((o) => o.id === rawSource) ? rawSource : "direct";

  const recommendation = recommendOffer(need, budget);

  const lead: Lead = {
    firstName,
    email,
    phone,
    profile,
    need,
    budget,
    projectDescription,
    source,
    createdAt: new Date().toISOString(),
    offerRecommendation: recommendation.label,
  };

  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;

  if (!to || !from) {
    /* Sans configuration d'envoi, la demande est tout de même tracée
       côté serveur : elle n'est pas perdue, et le prospect voit une
       confirmation normale plutôt qu'une panne. */
    console.error("[lead] envoi non configuré (LEAD_TO_EMAIL / LEAD_FROM_EMAIL)", lead);
    return Response.json({ ok: true, delivered: false }, { status: 200 });
  }

  /* Les deux envois sont indépendants : l'échec de la confirmation ne
     doit pas emporter la notification, et inversement. */
  const [notification, confirmation] = await Promise.all([
    sendEmail({
      from,
      to,
      replyTo: email,
      subject: `Nouvelle demande — ${firstName} · ${labelOf(NEEDS, need)} · ${labelOf(BUDGETS, budget)}`,
      html: notificationHtml(lead),
    }),
    sendEmail({
      from,
      to: email,
      subject: "Votre demande est bien reçue — BLOO",
      html: confirmationHtml(firstName),
    }),
  ]);

  if (!notification.ok) {
    console.error("[lead] notification non délivrée", notification.error, lead);
  }
  if (!confirmation.ok) {
    console.error("[lead] confirmation non délivrée", confirmation.error, {
      email: lead.email,
    });
  }

  /* Le prospect voit une confirmation dès lors que sa demande est
     enregistrée : un incident d'envoi nous regarde, pas lui. */
  return Response.json(
    { ok: true, delivered: notification.ok },
    { status: 200 },
  );
}

/* Toute autre méthode reçoit un 405 explicite plutôt qu'un silence. */
export async function GET() {
  return methodNotAllowed();
}
export async function PUT() {
  return methodNotAllowed();
}
export async function PATCH() {
  return methodNotAllowed();
}
export async function DELETE() {
  return methodNotAllowed();
}

function methodNotAllowed() {
  return Response.json(
    { error: "method_not_allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}
