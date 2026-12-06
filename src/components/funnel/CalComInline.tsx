"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/dist/ssr";
import { CALCOM_URL, FUNNEL_COPY } from "@/lib/funnel";

/* ------------------------------------------------------------------ */
/*  Cal.com, intégré dans la page.                                    */
/*                                                                    */
/*  Remplace l'intégration Calendly. Aucune dépendance npm ici non     */
/*  plus — Cal.com ne l'exige pas pour un embed simple, et on garde    */
/*  ainsi le contrôle complet sur le chargement, comme pour Calendly.  */
/*                                                                    */
/*  La mécanique de chargement diffère cependant de celle de Calendly. */
/*  Calendly livrait un script classique : une fois `widget.js` chargé,*/
/*  `window.Calendly` existait et on l'appelait. Cal.com fonctionne à  */
/*  l'inverse : `window.Cal` doit exister AVANT même que le script     */
/*  n'ait fini de charger, pour mettre en file d'attente les appels    */
/*  faits entre-temps. `installCalBootstrap` ci-dessous est ce         */
/*  chargeur — porté ligne à ligne depuis le code source officiel      */
/*  (calcom/cal.com, packages/embeds/embed-core), pas deviné.          */
/*                                                                    */
/*  Autre différence, favorable : Cal.com redimensionne lui-même son   */
/*  iframe selon son contenu. Calendly ne le faisait pas — la moitié   */
/*  de CalendlyInline.tsx consistait à suivre sa hauteur par           */
/*  `postMessage` pour éviter un contenu tronqué ou un vide béant.     */
/*  Cette mécanique disparaît : le conteneur n'a plus qu'un plancher   */
/*  de départ, jamais de plafond, jamais de recadrage forcé.           */
/*                                                                    */
/*  Ce composant n'est monté que sur l'écran de confirmation du        */
/*  tunnel : le script ne part donc jamais depuis l'accueil ni depuis  */
/*  les quatre étapes du formulaire. Voir FunnelForm.                  */
/* ------------------------------------------------------------------ */

const EMBED_SCRIPT_SRC = "https://app.cal.com/embed/embed.js";
const EMBED_ORIGIN = "https://app.cal.com";

/*  Espace de nom de cet embed. Cal.com admet plusieurs calendriers
    indépendants sur une même page, chacun sous son propre nom ; un
    seul nous suffit, mais le préfixe évite toute collision si un
    autre embed Cal.com apparaissait un jour ailleurs sur le site. */
const NAMESPACE = "bloo-rdv";

/*  Le « calLink » attendu par Cal.com est le chemin après le domaine
    (« kylian-haidar-gcjpd7/30min »), jamais l'URL complète. On le tire
    de CALCOM_URL plutôt que de le recopier : une seule source de
    vérité pour ce lien dans tout le projet. */
const CAL_LINK = new URL(CALCOM_URL).pathname.replace(/^\//, "");

/*  Délai au-delà duquel on considère que Cal.com ne rendra rien.
    Même filet de sécurité que pour Calendly : si `linkReady` n'arrive
    jamais (réseau, bloqueur de contenu, service en panne), le
    prospect ne doit pas rester devant un cadre vide sans explication. */
const VEILLE_MS = 12000;

/*  Surface réellement utilisée du script officiel. `Cal` est un
    APPELABLE porteur d'état (`q`, `loaded`, `ns`), pas un objet plat :
    la forme du fichier source de Cal.com, reprise telle quelle. */
interface CalApi {
  (...args: unknown[]): void;
  q?: unknown[][];
  loaded?: boolean;
  ns?: Record<string, CalApi>;
}

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

/*  Port fidèle du chargeur officiel de Cal.com (vérifié sur
    calcom/cal.com, packages/embeds/embed-core/index.html) : tant que
    le vrai script n'a pas fini de charger, chaque appel à `Cal(...)`
    est simplement empilé dans `q`, rejoué une fois `embed.js` prêt.
    Idempotent par construction — si `window.Cal` existe déjà, la
    fonction ne fait rien : rappelable sans risque à chaque montage. */
function installCalBootstrap(): void {
  if (window.Cal) return;

  const push = (api: CalApi, args: unknown[]) => {
    api.q!.push(args);
  };

  const cal: CalApi = (...args: unknown[]) => {
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q ?? [];
      document.head.appendChild(document.createElement("script")).src =
        EMBED_SCRIPT_SRC;
      cal.loaded = true;
    }
    if (args[0] === "init") {
      const namespace = args[1];
      const api: CalApi = (...a: unknown[]) => push(api, a);
      api.q = [];
      if (typeof namespace === "string") {
        cal.ns![namespace] = cal.ns![namespace] ?? api;
        push(cal.ns![namespace], args);
        push(cal, ["initNamespace", namespace]);
      } else {
        push(cal, args);
      }
      return;
    }
    push(cal, args);
  };
  cal.q = [];
  window.Cal = cal;
}

type Props = {
  firstName: string;
  email: string;
  /** Prévient la page quand le rendez-vous est pris. */
  onScheduled?: () => void;
};

export function CalComInline({ firstName, email, onScheduled }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"chargement" | "pret" | "echec">(
    "chargement",
  );
  const veille = useRef<number | undefined>(undefined);

  /*  Valeurs figées au premier rendu : l'embed ne lit le préremplissage
      qu'une fois, et le reconstruire parce qu'une prop a changé ferait
      perdre au prospect sa sélection en cours. */
  const seed = useRef({ firstName, email });

  /*  Gardée dans une ref pour que les écouteurs, montés une seule fois,
      voient toujours la dernière fonction reçue. */
  const scheduled = useRef(onScheduled);
  useEffect(() => {
    scheduled.current = onScheduled;
  }, [onScheduled]);

  /* ---------------- Montage du widget ---------------- */
  useEffect(() => {
    const el = host.current;
    if (!el || !CALCOM_URL) return;

    let annule = false;
    installCalBootstrap();
    const Cal = window.Cal!;

    Cal("init", NAMESPACE, { origin: EMBED_ORIGIN });

    /*  Un remontage rappellerait « inline » alors que l'iframe
        précédente est encore là : on repart d'un conteneur vide,
        même défense que pour Calendly. */
    el.innerHTML = "";

    const { firstName: prenom, email: mail } = seed.current;
    Cal.ns![NAMESPACE]("inline", {
      elementOrSelector: el,
      calLink: CAL_LINK,
      config: { name: prenom, email: mail },
    });

    /*  Thème clair conservé à l'identique de ce qui existait : Cal.com
        supporte un vrai thème sombre (contrairement à Calendly, qui
        l'ignorait sur ce compte), mais l'introduire n'a pas été
        demandé et changerait un rendu déjà validé. Seule la couleur
        d'accent — le volt de BLOO — est reprise, dans le même esprit
        que ce qui était déjà tenté (sans effet) du temps de Calendly. */
    Cal.ns![NAMESPACE]("ui", {
      theme: "light",
      styles: { branding: { brandColor: "#2b4bff" } },
      layout: "month_view",
      hideEventTypeDetails: false,
    });

    /*  `linkReady` est le signal que l'embed a réellement peint son
        contenu — l'équivalent, chez Cal.com, de ce que
        `calendly.event_type_viewed` signalait côté Calendly. Sans lui,
        rien ne prouve que la page blanche sous l'iframe n'est pas
        restée blanche pour de bon. */
    const onReady = () => {
      if (annule) return;
      window.clearTimeout(veille.current);
      setState("pret");
    };
    const onBooked = () => {
      if (annule) return;
      scheduled.current?.();
    };

    Cal.ns![NAMESPACE]("on", { action: "linkReady", callback: onReady });
    Cal.ns![NAMESPACE]("on", {
      action: "bookingSuccessfulV2",
      callback: onBooked,
    });

    veille.current = window.setTimeout(() => {
      setState((prec) => (prec === "pret" ? prec : "echec"));
    }, VEILLE_MS);

    return () => {
      annule = true;
      window.clearTimeout(veille.current);
      Cal.ns?.[NAMESPACE]?.("off", { action: "linkReady", callback: onReady });
      Cal.ns?.[NAMESPACE]?.("off", {
        action: "bookingSuccessfulV2",
        callback: onBooked,
      });
      /*  embed.js n'expose pas de destruction complète de l'instance :
          on vide le conteneur pour que l'iframe ne survive pas au
          démontage. */
      if (el) el.innerHTML = "";
    };
  }, []);

  /* ---------------- Nom du cadre ---------------- */
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    /*  L'iframe est créée par embed.js, on ne sait pas exactement
        quand : on guette son arrivée plutôt que de deviner un délai.
        Seul l'attribut `title` de NOTRE élément est touché — rien du
        document Cal.com, qui est cross-origin et le restera. */
    const nommer = () => {
      const frame = el.querySelector("iframe");
      if (!frame) return false;
      frame.setAttribute("title", FUNNEL_COPY.success.calcomFrameTitle);
      return true;
    };
    if (nommer()) return;
    const mo = new MutationObserver(() => {
      if (nommer()) mo.disconnect();
    });
    mo.observe(el, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);

  if (!CALCOM_URL) return null;

  return (
    <div className="relative">
      {/*  Pas de hauteur fixe, pas de plafond : Cal.com redimensionne
          lui-même son iframe selon l'étape (calendrier, créneaux,
          formulaire). Un plancher de départ évite seulement un
          effondrement à 0 px le temps que le contenu arrive.
          `min-w-0` et `max-w-full` : sans eux, la largeur minimale que
          Cal.com pose sur son propre nœud dépasserait du cadre sur les
          écrans les plus étroits. */}
      <div
        ref={host}
        className="min-h-[700px] w-full min-w-0 max-w-full [&_iframe]:!w-full [&_iframe]:!min-w-0 [&_iframe]:border-0"
      />

      {/*  Voile d'attente posé PAR-DESSUS le conteneur, jamais à sa
          place : `elementOrSelector` doit déjà exister dans le DOM
          quand Cal.com s'initialise. */}
      {state !== "pret" && (
        <div className="absolute inset-0 grid place-items-center bg-white">
          {state === "chargement" ? (
            <p className="flex items-center gap-3 text-sm text-night-700">
              <span
                aria-hidden
                className="size-4 animate-spin rounded-full border-2 border-night-700/15 border-t-volt"
              />
              {FUNNEL_COPY.success.calcomLoading}
            </p>
          ) : (
            /*  Script bloqué (réseau, bloqueur de contenu) : on donne la
                sortie manuelle plutôt qu'un cadre vide. */
            <p className="max-w-[38ch] px-6 text-center text-sm leading-relaxed text-night-700">
              {FUNNEL_COPY.success.calcomFailed}{" "}
              <a
                href={CALCOM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-volt underline underline-offset-4"
              >
                {FUNNEL_COPY.success.calcomCta}
                <ArrowSquareOutIcon size={14} aria-hidden />
              </a>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
