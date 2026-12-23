"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_EMAIL } from "@/lib/data";
import { CalComInline } from "./CalComInline";
import { CalendarGate } from "@/components/consent/CalendarGate";
import {
  BUDGETS,
  CALCOM_URL,
  FUNNEL_COPY,
  NEEDS,
  PROFILES,
  isValidEmail,
  isValidFirstName,
  isValidOptionalPhone,
  type BudgetId,
  type FunnelEntry,
  type NeedId,
  type ProfileId,
} from "@/lib/funnel";

const TOTAL_STEPS = 4;
const EASE = [0.16, 1, 0.3, 1] as const;

type Answers = {
  profile: ProfileId | null;
  need: NeedId | null;
  budget: BudgetId | null;
  firstName: string;
  email: string;
  phone: string;
  projectDescription: string;
  consent: boolean;
};

type FieldErrors = Partial<Record<"firstName" | "email" | "phone" | "consent", string>>;

/* Choix unique présenté en boutons pleine largeur : la cible tactile
   fait toute la ligne, et le clavier les parcourt comme des radios. */
function ChoiceList<T extends string>({
  name,
  options,
  value,
  onSelect,
}: {
  name: string;
  options: readonly { id: T; label: string }[];
  value: T | null;
  onSelect: (id: T) => void;
}) {
  return (
    <div role="radiogroup" aria-labelledby={`${name}-legend`} className="mt-8 grid gap-3">
      {options.map((opt) => {
        const selected = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onSelect(opt.id)}
            className={`flex min-h-[56px] w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-base transition-colors duration-200 ${
              selected
                ? "border-volt bg-volt/12 text-ink"
                : "border-white/10 bg-night-900/60 text-ink-dim hover:border-white/20 hover:text-ink"
            }`}
          >
            <span className="font-medium">{opt.label}</span>
            <span
              aria-hidden
              className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
                selected ? "border-volt bg-volt text-white" : "border-white/20"
              }`}
            >
              {selected && <CheckIcon size={13} weight="bold" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-ink-faint">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-glow">
          {error}
        </p>
      )}
    </div>
  );
}

/* 16px minimum sur les champs : en dessous, iOS zoome à la mise au point
   et casse la mise en page. */
const INPUT_CLASS =
  "w-full rounded-xl border border-white/12 bg-night-900/70 px-4 py-3.5 text-base text-ink placeholder:text-ink-faint transition-colors duration-200 focus:border-volt focus:outline-none";

export function FunnelForm({
  entry,
  header,
}: {
  entry: FunnelEntry | null;
  /* Entête de la page, rendue par le composant serveur et passée ici
     pour que la confirmation puisse la remplacer : laisser « Quatre
     questions. Pas une de plus. » au-dessus de « Votre demande a bien
     été reçue » donnerait deux titres qui se contredisent. */
  header?: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Answers>({
    profile: null,
    /* Le clic sur une carte d'offre a déjà répondu à l'étape 2 : on la
       pré-coche sans la verrouiller. */
    need: entry?.need ?? null,
    budget: null,
    firstName: "",
    email: "",
    phone: "",
    projectDescription: "",
    consent: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  /* Passe à vrai sur l'événement `bookingSuccessfulV2`. Le
     calendrier reste monté : c'est lui qui affiche le récapitulatif du
     rendez-vous, on ne fait que changer le texte au-dessus. */
  const [booked, setBooked] = useState(false);
  const onScheduled = useCallback(() => setBooked(true), []);

  /* Horodatage posé après le montage : appeler Date.now() pendant le
     rendu rendrait celui-ci impur. */
  const startedAt = useRef<number | null>(null);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const honeypot = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) =>
    setAnswers((a) => ({ ...a, [key]: value }));

  /* Le focus suit l'étape : sans cela, un lecteur d'écran resterait sur
     le bouton disparu et n'annoncerait jamais la question suivante. */
  const goTo = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const advance = (next: number) => {
    if (next <= TOTAL_STEPS) goTo(next);
  };

  const lowBudget = BUDGETS.find((b) => b.id === answers.budget)?.isLow ?? false;
  /*  Le champ libre est mis en avant quand le besoin reste flou : c'est
      là que le contexte manque le plus. Auparavant ce déclencheur était
      le profil « Particulier », qui n'existe plus. */
  const besoinFlou = answers.need === "unsure";

  const validateStep4 = (): boolean => {
    const next: FieldErrors = {};
    if (!isValidFirstName(answers.firstName)) next.firstName = FUNNEL_COPY.errors.firstName;
    if (!isValidEmail(answers.email))
      next.email = answers.email.trim() === "" ? FUNNEL_COPY.errors.emailEmpty : FUNNEL_COPY.errors.email;
    if (!isValidOptionalPhone(answers.phone)) next.phone = FUNNEL_COPY.errors.phone;
    if (!answers.consent) next.consent = FUNNEL_COPY.errors.consent;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    /* Garde-fou : une soumission ne peut venir que de la dernière étape.
       Sans elle, la touche Entrée dans un champ ou un bouton réconcilié
       par React déclencherait l'envoi par surprise. */
    if (step !== TOTAL_STEPS) return;
    if (!validateStep4()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...answers,
          source: entry?.offerId ?? "direct",
          /* Champs anti-robot : jamais remplis par un humain. */
          website: honeypot.current?.value ?? "",
          elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
        }),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStatus("sent");
      requestAnimationFrame(() => headingRef.current?.focus());
    } catch {
      setStatus("error");
    }
  };

  /* ---------------------------------------------------------------- */
  /*  Confirmation                                                     */
  /* ---------------------------------------------------------------- */
  if (status === "sent") {
    return (
      /* Le cadre s'élargit par rapport aux quatre étapes : Cal.com gère
         lui-même sa mise en page (calendrier et créneaux côte à côte
         ou empilés) et la hauteur qui va avec, donc plus de seuil de
         largeur précis à viser comme du temps de Calendly — on garde
         une largeur confortable pour l'agencement côte à côte. */
      <div className="mx-auto w-full max-w-[1120px]">
        {/* `aria-live` : après la réservation, seul le texte change —
            sans région active, un lecteur d'écran ne l'annoncerait
            jamais. `polite` attend une pause plutôt que de couper. */}
        <div aria-live="polite" className="mx-auto max-w-[560px] text-center">
          <span
            aria-hidden
            className="mx-auto grid size-16 place-items-center rounded-full border border-volt/40 bg-volt/12 text-glow"
          >
            <CheckIcon size={30} weight="bold" />
          </span>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-display mt-8 text-3xl font-extrabold leading-tight tracking-tight text-ink outline-none sm:text-4xl"
          >
            {booked ? FUNNEL_COPY.success.scheduledTitle : FUNNEL_COPY.success.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-dim">
            {booked ? FUNNEL_COPY.success.scheduledNext : FUNNEL_COPY.success.next}
          </p>
        </div>

        {/* Prise de rendez-vous. Sans URL configurée, on affiche
            l'engagement de rappel plutôt qu'un cadre mort. */}
        {CALCOM_URL ? (
          <div className="mt-12 sm:mt-14">
            <div className="text-center">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                {FUNNEL_COPY.success.calendarTitle}
              </h2>
              <p className="mx-auto mt-3 max-w-[48ch] text-sm leading-relaxed text-ink-dim">
                {FUNNEL_COPY.success.calendarHelp}
              </p>
            </div>

            {/* La carte est BLANCHE, et c'est délibéré.

                Cal.com sait afficher un vrai thème sombre avec une
                couleur de marque personnalisée — contrairement à
                Calendly, qui l'ignorait sur ce compte. Le thème clair
                est repris ici pour ne pas changer un rendu déjà
                validé, pas parce que Cal.com l'imposerait. Un cadre
                sombre laisserait donc un rectangle blanc à angles
                droits flotter au milieu — précisément la rupture qu'on
                veut éviter. En donnant au cadre la couleur du widget,
                la jonction disparaît : il ne reste qu'une surface
                claire, arrondie et détourée, posée sur la nuit BLOO.

                Le jour d'un passage à un thème sombre, il suffira de
                rendre ce fond sombre et de changer `theme` dans
                CalComInline : la couleur de marque, elle, est déjà
                envoyée. */}
            <div className="relative mt-8">
              {/* Halo posé DERRIÈRE la carte, pas dedans : à
                  l'intérieur, `overflow-hidden` le trancherait. */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-8 -top-10 bottom-0 -z-10 rounded-full bg-volt/12 blur-[60px] lg:blur-[100px]"
              />
              {/* Même bordure dégradée que la carte d'offre vedette
                  (voir Offers.tsx) : le calendrier devient une carte
                  BLOO parmi les autres, pas un cadre inventé pour
                  l'occasion. Le liseré reprend glow → volt → viole,
                  donc le blanc du widget est tenu par les couleurs du
                  site sur tout son pourtour. */}
              <div className="overflow-hidden rounded-card bg-gradient-to-br from-glow/50 via-volt/60 to-viole/50 p-px shadow-[0_24px_80px_rgba(0,56,208,0.3)]">
                <div className="overflow-hidden rounded-[calc(var(--radius-card)-1px)] bg-white">
                  <CalendarGate>
                    <CalComInline
                      firstName={answers.firstName.trim()}
                      email={answers.email.trim()}
                      onScheduled={onScheduled}
                    />
                  </CalendarGate>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-8 max-w-[560px] rounded-card border border-white/10 bg-night-900/60 p-6 text-center">
            <p className="text-sm leading-relaxed text-ink-dim">
              {FUNNEL_COPY.success.fallback}
            </p>
          </div>
        )}

        <div className="text-center">
          <Link
            href="/pubs"
            className="mt-10 inline-block text-sm text-ink-faint underline decoration-white/20 underline-offset-4 transition-colors hover:text-ink"
          >
            Revenir au site
          </Link>
        </div>
      </div>
    );
  }

  /* ---------------------------------------------------------------- */
  /*  Tunnel                                                           */
  /* ---------------------------------------------------------------- */
  const current = FUNNEL_COPY.steps[step - 1];
  const canContinue =
    (step === 1 && answers.profile) ||
    (step === 2 && answers.need) ||
    (step === 3 && answers.budget);

  return (
    /* L'entête reste hors du cadre de 560px : elle occupe la pleine
       largeur de la page, exactement comme avant. */
    <>
      {header}
      <div className="mx-auto max-w-[560px]">
      {entry && (
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-night-900/60 px-4 py-2 text-xs text-ink-dim">
          <span aria-hidden className="size-1.5 rounded-full bg-volt" />
          {FUNNEL_COPY.entryBadge} <span className="text-ink">{entry.offerName}</span>
        </p>
      )}

      {/* Progression : un compteur lisible plutôt qu'une barre décorative */}
      <div className="flex items-center gap-4">
        <p className="font-mono text-sm text-ink-faint" aria-hidden>
          <span className="text-glow">{String(step).padStart(2, "0")}</span> /{" "}
          {String(TOTAL_STEPS).padStart(2, "0")}
        </p>
        <div className="h-px flex-1 bg-white/10" aria-hidden>
          <motion.div
            className="h-px bg-volt"
            initial={false}
            animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
          />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Étape {step} sur {TOTAL_STEPS} : {current.question}
      </p>

      <form onSubmit={submit} noValidate>
        {/* Piège à robots : hors flux, invisible, jamais annoncé */}
        <div aria-hidden className="pointer-events-none absolute -left-[9999px] opacity-0">
          <label htmlFor="website">Ne pas remplir</label>
          <input id="website" ref={honeypot} type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
          >
            <h1
              id={`step-${step}-legend`}
              ref={headingRef}
              tabIndex={-1}
              className="font-display mt-8 text-2xl font-extrabold leading-tight tracking-tight text-ink outline-none sm:text-3xl"
            >
              {current.question}
            </h1>
            <p className="mt-2 text-sm text-ink-dim">{current.help}</p>

            {step === 1 && (
              <ChoiceList
                name={`step-${step}`}
                options={PROFILES}
                value={answers.profile}
                onSelect={(id) => {
                  set("profile", id);
                  advance(2);
                }}
              />
            )}

            {step === 2 && (
              <ChoiceList
                name={`step-${step}`}
                options={NEEDS}
                value={answers.need}
                onSelect={(id) => {
                  set("need", id);
                  advance(3);
                }}
              />
            )}

            {step === 3 && (
              <>
                <ChoiceList
                  name={`step-${step}`}
                  options={BUDGETS}
                  value={answers.budget}
                  onSelect={(id) => set("budget", id)}
                />
                {/* Budget serré : on oriente, on n'écarte pas */}
                {lowBudget && (
                  <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-5 rounded-2xl border border-glow/25 bg-glow/6 p-5 text-sm leading-relaxed text-ink-dim"
                  >
                    {FUNNEL_COPY.lowBudgetNotice}
                  </motion.p>
                )}
              </>
            )}

            {step === 4 && (
              <div className="mt-8 grid gap-5">
                <Field id="firstName" label="Prénom" error={errors.firstName}>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    value={answers.firstName}
                    onChange={(e) => set("firstName", e.target.value)}
                    aria-invalid={!!errors.firstName}
                    aria-describedby={errors.firstName ? "firstName-error" : undefined}
                    className={INPUT_CLASS}
                  />
                </Field>

                <Field id="email" label="Email" error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    /* `type=email` et `type=tel` ouvrent le bon clavier mobile */
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    value={answers.email}
                    onChange={(e) => set("email", e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={INPUT_CLASS}
                  />
                </Field>

                <Field id="phone" label="Téléphone (facultatif)" error={errors.phone}>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={answers.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={INPUT_CLASS}
                  />
                </Field>

                <Field
                  id="projectDescription"
                  label={FUNNEL_COPY.descriptionLabel}
                  hint={
                    besoinFlou
                      ? FUNNEL_COPY.descriptionEncouraged
                      : FUNNEL_COPY.descriptionOptional
                  }
                >
                  <textarea
                    id="projectDescription"
                    name="projectDescription"
                    rows={besoinFlou ? 5 : 3}
                    maxLength={2000}
                    value={answers.projectDescription}
                    onChange={(e) => set("projectDescription", e.target.value)}
                    className={`${INPUT_CLASS} resize-y`}
                  />
                </Field>

                <div>
                  <label
                    htmlFor="consent"
                    className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-night-900/60 p-4 text-sm leading-relaxed text-ink-dim"
                  >
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      checked={answers.consent}
                      onChange={(e) => set("consent", e.target.checked)}
                      aria-invalid={!!errors.consent}
                      aria-describedby={errors.consent ? "consent-error" : "consent-help"}
                      className="mt-0.5 size-5 shrink-0 accent-volt"
                    />
                    <span>
                      <span className="text-ink">{FUNNEL_COPY.consentLabel}</span>{" "}
                      <span id="consent-help">
                        {FUNNEL_COPY.consentHelp.replace(" Détails dans la politique de confidentialité.", "")}{" "}
                        <Link
                          href="/politique-de-confidentialite"
                          className="underline underline-offset-4 hover:text-ink"
                        >
                          Politique de confidentialité
                        </Link>
                      </span>
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="consent-error" role="alert" className="mt-2 text-sm text-glow">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {status === "error" && (
                  <p role="alert" className="text-sm leading-relaxed text-glow">
                    {FUNNEL_COPY.errors.submit}{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="underline underline-offset-4"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Barre d'action : le retour reste toujours accessible */}
        <div className="mt-10 flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => goTo(step - 1)}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/12 px-5 text-sm font-medium text-ink-dim transition-colors duration-200 hover:border-white/25 hover:text-ink"
            >
              <ArrowLeftIcon size={16} aria-hidden />
              {FUNNEL_COPY.back}
            </button>
          ) : (
            <span />
          )}

          {step < TOTAL_STEPS ? (
            <button
              key="next"
              type="button"
              onClick={() => advance(step + 1)}
              disabled={!canContinue}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-volt px-7 text-base font-semibold text-white transition-all duration-200 enabled:hover:bg-volt-deep disabled:cursor-not-allowed disabled:opacity-35"
            >
              {FUNNEL_COPY.next}
              <ArrowRightIcon size={18} aria-hidden />
            </button>
          ) : (
            <button
              key="submit"
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-volt px-7 text-base font-semibold text-white shadow-[0_12px_40px_rgba(46,99,255,0.3)] transition-all duration-200 enabled:hover:bg-volt-deep disabled:opacity-60"
            >
              {status === "sending" ? FUNNEL_COPY.submitting : FUNNEL_COPY.submit}
              {status !== "sending" && <ArrowRightIcon size={18} aria-hidden />}
            </button>
          )}
        </div>
      </form>
      </div>
    </>
  );
}
