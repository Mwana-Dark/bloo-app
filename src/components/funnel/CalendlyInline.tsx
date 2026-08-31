"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/dist/ssr";
import { CALENDLY_URL, FUNNEL_COPY } from "@/lib/funnel";

/* ------------------------------------------------------------------ */
/*  Calendly, intégré dans la page.                                   */
/*                                                                    */
/*  Aucune dépendance npm : `react-calendly` ne fait qu'envelopper le  */
/*  script officiel, chargé ici par `next/script`. Une dépendance de   */
/*  moins à suivre, et `onReady` donne exactement le point d'accroche  */
/*  dont Calendly a besoin — appelé au chargement du script PUIS à     */
/*  chaque remontage du composant.                                     */
/*                                                                    */
/*  Ce composant n'est monté que sur l'écran de confirmation du        */
/*  tunnel : le script ne part donc jamais depuis l'accueil ni depuis  */
/*  les quatre étapes du formulaire. Voir FunnelForm.                  */
/* ------------------------------------------------------------------ */

const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

/*  Réglages d'apparence, lus par Calendly dans la query string.

    Mesuré sur le compte réel : ces trois couleurs sont IGNORÉES —
    la personnalisation des couleurs est une option payante de
    Calendly. Le widget s'affiche donc dans son thème clair. On les
    laisse en place parce qu'elles ne coûtent rien et prendront effet
    d'elles-mêmes le jour d'un passage à une formule payante.
    `hide_gdpr_banner`, lui, fonctionne sur tous les comptes. */
function buildUrl(base: string): string {
  const url = new URL(base);
  url.searchParams.set("hide_gdpr_banner", "1");
  url.searchParams.set("background_color", "060a1c");
  url.searchParams.set("text_color", "eef2fc");
  url.searchParams.set("primary_color", "2e63ff");
  return url.toString();
}

/*  Hauteur du cadre.

    Calendly annonce lui-même la hauteur de son contenu par
    `postMessage` : 832px pour le calendrier seul, 1435px une fois une
    date choisie et les créneaux dépliés. On suit ces messages — c'est
    la seule façon d'éviter à la fois le contenu tronqué et le grand
    vide blanc sous le calendrier.

    Deux précautions :

    — un plancher, parce que Calendly émet au démarrage des valeurs
      transitoires (26px, puis 2px) qui écraseraient le cadre ;
    — un repli minuté : si aucune annonce n'arrive, on retombe sur la
      hauteur maximale mesurée à la main. Un cadre trop court ferait
      défiler le contenu DANS l'iframe, et sur iOS le doigt y reste
      pris — la page entière cesse alors de bouger.

    Valeurs de repli mesurées sur l'événement réel :
      largeur  < 1000px : calendrier et créneaux empilés -> 1433px
      largeur >= 1000px : disposition côte à côte        ->  796px */
const SEUIL_LARGE = 1000;
const PLANCHER = 400;
const REPLI_ETROIT = 1480;
const REPLI_LARGE = 840;
/*  Premier écran seul : sert de hauteur de départ, avant la première
    annonce, pour ne pas afficher un grand vide le temps du chargement. */
const DEPART_ETROIT = 900;
const DELAI_REPLI_MS = 6000;

/*  Délai au-delà duquel on considère que Calendly ne rendra rien.

    Mesuré : quand le widget fonctionne, il signale `event_type_viewed`
    puis une hauteur réelle en deux à quatre secondes. Quand son service
    flanche, l'iframe se charge — elle annonce même parfois une hauteur —
    mais reste VIDE et n'émet aucun de ces deux signaux. Sans cette
    veille, le prospect resterait devant un grand rectangle blanc sans
    la moindre explication. Douze secondes laissent de la marge à une
    connexion lente, et se tromper ne coûte rien : si Calendly finit
    par répondre, son premier signal relève le voile de lui-même. */
const VEILLE_MS = 12000;

type Props = {
  firstName: string;
  email: string;
  /** Prévient la page quand le rendez-vous est pris. */
  onScheduled?: () => void;
};

export function CalendlyInline({ firstName, email, onScheduled }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"chargement" | "pret" | "echec">(
    "chargement",
  );
  /*  null au premier rendu : la classe CSS fait foi, donc serveur et
      client produisent exactement le même HTML. */
  const [hauteur, setHauteur] = useState<number | null>(null);
  /*  Largeur du cadre : c'est elle, et non celle de l'écran, qui
      décide de la disposition retenue par Calendly. */
  const large = useRef<boolean | null>(null);
  const annonceRecue = useRef(false);
  const veille = useRef<number | undefined>(undefined);

  /*  Valeurs figées au premier rendu : `initInlineWidget` ne lit le
      préremplissage qu'une fois, et remonter l'iframe parce qu'une
      prop a changé ferait perdre au prospect sa sélection. */
  const seed = useRef({ firstName, email });

  /*  Gardée dans une ref pour que l'écouteur de messages, monté une
      seule fois, voie toujours la dernière fonction reçue. */
  const scheduled = useRef(onScheduled);
  useEffect(() => {
    scheduled.current = onScheduled;
  }, [onScheduled]);

  /* ---------------- Montage du widget ---------------- */
  /*  `onReady` se déclenche au chargement du script et à chaque
      remontage : c'est le point d'accroche prévu pour les scripts
      tiers qui doivent être ré-initialisés côté client. */
  const init = useCallback(() => {
    const el = host.current;
    if (!el || !window.Calendly || !CALENDLY_URL) return;
    /*  Un remontage rappelle `onReady` alors que l'iframe précédente
        est encore là : on repart d'un conteneur vide plutôt que d'en
        empiler une seconde. */
    el.innerHTML = "";
    const { firstName: prenom, email: mail } = seed.current;
    window.Calendly.initInlineWidget({
      url: buildUrl(CALENDLY_URL),
      parentElement: el,
      /*  Le prospect vient de saisir ces deux champs : les lui
          redemander est la première cause d'abandon à cette étape.
          Le téléphone n'est pas préinjecté — l'événement ne le
          demande pas, et on laisse Calendly poser ses questions
          telles qu'elles sont configurées côté compte.
          `name` sert aux formulaires à champ unique, `firstName` à
          ceux qui séparent prénom et nom : envoyer les deux couvre
          les deux réglages, Calendly ignore celui qui ne s'applique
          pas. */
      prefill: { name: prenom, firstName: prenom, email: mail },
    });

    /*  On ne bascule PAS sur « pret » ici : que `initInlineWidget`
        rende la main prouve seulement que l'iframe a été posée, pas
        que Calendly a affiché quoi que ce soit. C'est le premier
        signal réel du widget qui lève le voile — voir l'écouteur de
        messages. En attendant, la veille court. */
    window.clearTimeout(veille.current);
    veille.current = window.setTimeout(() => {
      setState((prec) => (prec === "pret" ? prec : "echec"));
    }, VEILLE_MS);
  }, []);

  /*  Le script a pu être chargé lors d'une visite précédente de cet
      écran : `next/script` ne le retélécharge pas et, selon le moment,
      `onReady` peut avoir déjà eu lieu. On initialise donc aussi au
      montage si `window.Calendly` est déjà là. */
  useEffect(() => {
    if (window.Calendly) init();
    const el = host.current;
    return () => {
      window.clearTimeout(veille.current);
      /*  widget.js n'expose pas de destruction : on vide le conteneur
          pour que l'iframe ne survive pas au démontage. */
      if (el) el.innerHTML = "";
    };
  }, [init]);

  /* ---------------- Nom du cadre ---------------- */
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    /*  L'iframe est créée par widget.js, on ne sait pas exactement
        quand : on guette son arrivée plutôt que de deviner un délai.
        Seul l'attribut `title` de NOTRE élément est touché — rien du
        document Calendly, qui est cross-origin et le restera. */
    const nommer = () => {
      const frame = el.querySelector("iframe");
      if (!frame) return false;
      frame.setAttribute("title", FUNNEL_COPY.success.calendlyFrameTitle);
      return true;
    };
    if (nommer()) return;
    const mo = new MutationObserver(() => {
      if (nommer()) mo.disconnect();
    });
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);

  /* ---------------- Hauteur ---------------- */
  useEffect(() => {
    const el = host.current;
    if (!el) return;

    /*  Seule la largeur est lue : régler la hauteur ne peut donc pas
        relancer l'observateur en boucle. */
    const ro = new ResizeObserver(([e]) => {
      const estLarge = e.contentRect.width >= SEUIL_LARGE;
      if (large.current === estLarge) return;
      large.current = estLarge;
      /*  Tant que Calendly n'a rien annoncé, on pose la hauteur du
          premier écran. Après, ses annonces font autorité : on ne
          revient pas dessus sur un simple changement de largeur. */
      if (!annonceRecue.current) {
        setHauteur(estLarge ? REPLI_LARGE : DEPART_ETROIT);
      }
    });
    ro.observe(el);

    /*  Filet : aucune annonce reçue, on prend la hauteur maximale. */
    const repli = window.setTimeout(() => {
      if (!annonceRecue.current) {
        setHauteur(large.current ? REPLI_LARGE : REPLI_ETROIT);
      }
    }, DELAI_REPLI_MS);

    return () => {
      ro.disconnect();
      window.clearTimeout(repli);
    };
  }, []);

  /* ---------------- Messages émis par l'iframe ---------------- */
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      /*  N'importe quelle page peut poster un message : on vérifie
          l'origine avant de faire quoi que ce soit de la charge. */
      if (!/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/.test(e.origin)) return;
      const data = e.data as
        | { event?: string; payload?: { height?: string } }
        | null;
      if (!data || typeof data.event !== "string") return;

      /*  Signal que Calendly a bel et bien peint son contenu. Les
          hauteurs transitoires (2px, 26px) ne comptent pas : elles
          arrivent avant le rendu et lèveraient le voile trop tôt. */
      const vivant =
        data.event === "calendly.event_type_viewed" ||
        (data.event === "calendly.page_height" &&
          parseInt(data.payload?.height ?? "", 10) >= PLANCHER);

      if (vivant) {
        window.clearTimeout(veille.current);
        /*  Un service revenu après coup relève le voile de lui-même. */
        setState("pret");
      }

      if (data.event === "calendly.page_height") {
        const px = parseInt(data.payload?.height ?? "", 10);
        if (!Number.isFinite(px) || px < PLANCHER) return;
        annonceRecue.current = true;
        setHauteur(px);
        return;
      }

      if (data.event === "calendly.event_scheduled") scheduled.current?.();
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (!CALENDLY_URL) return null;

  return (
    <div className="relative">
      {/*  `afterInteractive` : le composant n'existe qu'une fois la
          demande envoyée, donc « dès que possible » veut dire ici « dès
          que le prospect arrive sur l'écran de réservation ». Attendre
          l'inactivité du navigateur (`lazyOnload`) ne ferait que
          retarder ce qu'il est venu chercher. */}
      <Script
        src={SCRIPT_SRC}
        strategy="afterInteractive"
        onReady={init}
        onError={() => setState("echec")}
      />

      {/*  Le conteneur porte la hauteur, l'iframe la remplit. Une
          hauteur explicite évite aussi le décalage de mise en page
          pendant le chargement. */}
      <div
        ref={host}
        style={hauteur ? { height: `${hauteur}px` } : undefined}
        /*  `min-w-0` et `max-w-full` : sans eux, la largeur minimale de
            320px que Calendly pose sur son propre nœud dépasserait du
            cadre sur les écrans les plus étroits. */
        className="h-[900px] w-full min-w-0 max-w-full overflow-hidden rounded-[calc(var(--radius-card)-1px)] transition-[height] duration-300 ease-out motion-reduce:transition-none [&_iframe]:!h-full [&_iframe]:!w-full [&_iframe]:!min-w-0 [&_iframe]:border-0"
      />

      {/*  Voile d'attente posé PAR-DESSUS le conteneur, jamais à sa
          place : `parentElement` doit déjà exister dans le DOM quand
          Calendly s'initialise. */}
      {state !== "pret" && (
        <div className="absolute inset-0 grid place-items-center bg-white">
          {state === "chargement" ? (
            <p className="flex items-center gap-3 text-sm text-night-700">
              <span
                aria-hidden
                className="size-4 animate-spin rounded-full border-2 border-night-700/15 border-t-volt"
              />
              {FUNNEL_COPY.success.calendlyLoading}
            </p>
          ) : (
            /*  Script bloqué (réseau, bloqueur de contenu) : on donne la
                sortie manuelle plutôt qu'un cadre vide. */
            <p className="max-w-[38ch] px-6 text-center text-sm leading-relaxed text-night-700">
              {FUNNEL_COPY.success.calendlyFailed}{" "}
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-volt underline underline-offset-4"
              >
                {FUNNEL_COPY.success.calendlyCta}
                <ArrowSquareOutIcon size={14} aria-hidden />
              </a>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/*  Surface réellement utilisée du script officiel. */
declare global {
  interface Window {
    Calendly?: {
      initInlineWidget(options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: Record<string, unknown>;
        utm?: Record<string, unknown>;
      }): void;
    };
  }
}
