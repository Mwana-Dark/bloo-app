import { MapPinIcon, ClockIcon, PhoneIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { CONTACT_EMAIL, FONDATEUR, MARQUEUR } from "@/lib/data";
import { Reveal } from "@/components/motion/Reveal";

/* ------------------------------------------------------------------ */
/*  Qui est derrière BLOO.                                            */
/*                                                                    */
/*  Écrit à la première personne. BLOO est une entreprise             */
/*  individuelle sans salarié : « notre équipe » serait faux, et un   */
/*  prospect qui découvre la vérité après coup ne revient pas.        */
/*                                                                    */
/*  Le nom, la photo et le mobile sont des MARQUEURS tant que la      */
/*  nouvelle immatriculation n'est pas prononcée. On préfère un       */
/*  emplacement visiblement vide à une donnée inventée : voir         */
/*  l'avertissement en tête de lib/data.ts.                           */
/* ------------------------------------------------------------------ */

/*  Affiche la donnée, ou le marqueur en clair si elle manque encore. */
function Donnee({ valeur }: { valeur: string }) {
  const manquante = valeur.startsWith("[");
  if (!manquante) return <>{valeur}</>;
  return (
    <span className="rounded-md border border-dashed border-glow/40 bg-volt/8 px-2 py-0.5 font-mono text-[13px] text-glow">
      {valeur}
    </span>
  );
}

export function Founder() {
  const photoManquante = FONDATEUR.photo.startsWith("[");
  const mobileManquant = FONDATEUR.mobile.startsWith("[");

  return (
    <section
      id="qui"
      className="relative overflow-hidden py-24 lg:py-32"
      aria-labelledby="qui-title"
    >
      <div
        aria-hidden
        className="absolute right-[-10%] top-1/3 h-[40vh] w-[45vw] rounded-full bg-volt/8 blur-[60px] lg:blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr] lg:items-start lg:gap-14">
          {/* Portrait */}
          <Reveal>
            {photoManquante ? (
              <div className="grid aspect-[4/5] w-full max-w-[280px] place-items-center rounded-card border border-dashed border-glow/40 bg-night-900/60 p-6 text-center">
                <span className="font-mono text-[13px] leading-relaxed text-glow">
                  {MARQUEUR.photo}
                  <br />
                  <span className="text-ink-faint">
                    portrait à déposer dans /public/brand/
                  </span>
                </span>
              </div>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={FONDATEUR.photo}
                alt={`Portrait de ${FONDATEUR.nom}, fondateur de BLOO`}
                className="aspect-[4/5] w-full max-w-[280px] rounded-card object-cover"
              />
            )}
          </Reveal>

          {/* Le texte, à la première personne */}
          <Reveal delay={0.1}>
            <h2
              id="qui-title"
              className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
            >
              Qui est derrière BLOO
            </h2>

            <div className="mt-5 flex max-w-[58ch] flex-col gap-3 text-base leading-relaxed text-ink-dim">
              <p>
                Je m&apos;appelle <Donnee valeur={FONDATEUR.nom} />, je crée des
                sites internet et des contenus vidéo depuis Istres.
              </p>
              <p>
                BLOO, c&apos;est moi. Pas de commercial, pas de chef de projet
                intermédiaire : la personne à qui vous parlez est celle qui
                conçoit et qui produit.
              </p>
              <p>
                Je travaille avec des commerces, des artisans et des
                indépendants qui font du bon travail sans que ça se voie en
                ligne.
              </p>
              <p>
                Vous m&apos;écrivez, je réponds. C&apos;est aussi simple que ça.
              </p>
            </div>

            {/* Coordonnées : de quoi vérifier qu'il y a bien quelqu'un */}
            <ul className="mt-8 flex flex-col gap-3 text-sm text-ink-dim">
              <li className="flex items-center gap-2.5">
                <MapPinIcon size={16} aria-hidden className="shrink-0 text-volt" />
                {FONDATEUR.zone}
              </li>
              <li className="flex items-center gap-2.5">
                <ClockIcon size={16} aria-hidden className="shrink-0 text-volt" />
                {FONDATEUR.disponibilite}
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon size={16} aria-hidden className="shrink-0 text-volt" />
                {mobileManquant ? (
                  <Donnee valeur={FONDATEUR.mobile} />
                ) : (
                  <a
                    href={`tel:${FONDATEUR.mobile.replace(/\s/g, "")}`}
                    className="text-ink underline decoration-white/20 underline-offset-4 transition-colors hover:text-glow"
                  >
                    {FONDATEUR.mobile}
                  </a>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <EnvelopeSimpleIcon size={16} aria-hidden className="shrink-0 text-volt" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-ink underline decoration-white/20 underline-offset-4 transition-colors hover:text-glow"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Transparence : la jeunesse de la structure est un argument,
            pas quelque chose à masquer. */}
        <Reveal delay={0.18}>
          <div className="mt-14 rounded-card border border-white/10 bg-night-900/60 p-7 lg:p-8">
            <p className="font-display text-lg font-bold text-ink sm:text-xl">
              BLOO est une jeune structure. Voilà ce que ça change pour vous.
            </p>
            <p className="mt-3 max-w-[76ch] text-[0.95rem] leading-relaxed text-ink-dim">
              Des tarifs de lancement qui ne reviendront pas. Un seul
              interlocuteur, joignable directement. Et une envie de réussir
              votre projet que personne n&apos;a plus après quinze ans.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
