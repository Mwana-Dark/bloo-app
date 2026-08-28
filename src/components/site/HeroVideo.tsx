"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type MotionValue } from "motion/react";
import { HERO_VIDEO } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  Film du hero.                                                     */
/*                                                                    */
/*  Le composant vit DANS la colonne de droite de la grille, jamais   */
/*  en position absolue par-dessus la section. C'est ce qui garantit  */
/*  structurellement l'absence de chevauchement : en une colonne      */
/*  (mobile) il se pose sous le texte, en deux colonnes (desktop) il  */
/*  se range à côté. Aucun z-index à maintenir.                       */
/*                                                                    */
/*  Le raccord au fond passe par un masque alpha (classe              */
/*  `hero-film-mask`, définie dans globals.css parce qu'elle change   */
/*  au point de rupture xl). Aucune bordure, aucun cadre, et surtout  */
/*  aucun fond coloré permanent : un halo posé derrière le film       */
/*  dépasserait du masque et dessinerait précisément la « bulle »     */
/*  qu'on cherche à supprimer. Le halo n'apparaît donc qu'en repli,   */
/*  si le film échoue.                                                */
/* ------------------------------------------------------------------ */

type HeroVideoProps = {
  /* Parallaxe pointeur héritée du hero : le film reprend le geste que
     portait le cristal, pour ne pas perdre ce réflexe du site. */
  x: MotionValue<number>;
  y: MotionValue<number>;
};

export function HeroVideo({ x, y }: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  /* Tant que `src` est nul, l'élément n'affiche que son poster et
     ne déclenche aucune requête. */
  const [src, setSrc] = useState<string | null>(null);

  /* ---- Chargement différé -----------------------------------------
     Le film pèse 5,7 Mo, soit 96 % du poids de la page. Demandé au
     premier rendu, il monopolise la bande passante : sur mobile, les
     polices passent derrière lui et le LCP s'effondre.

     On attend donc `load`, puis un moment d'inactivité du fil
     principal. Le titre, le texte et les boutons sont peints bien
     avant. Le poster de 11 Ko tient le cadre entre-temps.

     `saveData` est un choix explicite de l'utilisateur : on le
     respecte et on s'en tient au poster.                            */
  useEffect(() => {
    type Conn = { saveData?: boolean };
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    if (conn?.saveData) return;

    let cancelled = false;
    let idleId: number | undefined;
    const start = () => {
      if (!cancelled) setSrc(HERO_VIDEO.src);
    };
    const schedule = () => {
      const ric = (
        window as Window & {
          requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
        }
      ).requestIdleCallback;
      if (ric) idleId = ric(start, { timeout: 2500 });
      else idleId = window.setTimeout(start, 600);
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.clearTimeout(idleId);
    };
  }, []);

  /* ---- Lecture ----------------------------------------------------- */
  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;

    /* React n'écrit pas toujours l'attribut `muted` au premier rendu.
       Sans lui, Safari et Chrome refusent la lecture automatique. */
    v.muted = true;
    v.defaultMuted = true;

    /* Mouvement réduit : le film se fige au lieu de boucler sans fin.
       Décidé ici, dans un effet, et non pendant le rendu : un test de
       média au rendu donnerait un résultat différent sur le serveur et
       sur le client, donc une erreur d'hydratation. */
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) v.pause();
      else void v.play().catch(() => {});
    };
    apply();

    /* Le premier `play()` échoue tant que le décodeur n'a pas de
       données — c'est le cas courant sur un réseau lent, et le film
       restait alors figé à 0 s indéfiniment. On retente donc dès que
       le navigateur annonce qu'il peut lire. */
    v.addEventListener("canplay", apply);
    mq.addEventListener("change", apply);
    return () => {
      v.removeEventListener("canplay", apply);
      mq.removeEventListener("change", apply);
    };
  }, [src]);

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      /* La largeur déborde jusqu'au bord droit de l'écran — à toutes
         les tailles, et toujours du côté opposé au texte, donc sans
         risque de recouvrement. Le bord droit coïncide ainsi avec le
         bord de l'écran : aucune arête à voir.

         Le plafond de 34rem ne concerne que la disposition empilée :
         sans lui, une tablette de 768 px donnerait une vidéo de 744 px
         qui mangerait l'écran. `ml-auto` la garde collée à droite.

         À partir de xl, le cadre passe en 5:4 : plus haut, donc le
         sujet grandit. C'est le compromis limite — sur toute la durée
         du plan, le sujet descend jusqu'à 19 % du bord gauche, et un
         cadre plus haut encore ne laisserait plus au masque de marge
         vide où s'éteindre : il mordrait sur le portable. */
      className="hero-film-in hero-film-mask relative -mr-4 ml-auto aspect-4/3 w-[calc(100%+1rem)] max-w-[34rem] overflow-hidden sm:-mr-6 sm:w-[calc(100%+1.5rem)] lg:mr-0 lg:w-[calc(100%+max(2.5rem,(100vw-1400px)/2+2.5rem))] lg:max-w-none xl:aspect-5/4"
    >
      {failed ? (
        /* Repli : halo aux couleurs de la marque. Il ne vit que dans ce
           cas, donc il ne peut jamais dessiner de zone colorée autour
           d'un film qui, lui, s'affiche normalement. */
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_58%_46%,rgba(46,99,255,0.22),rgba(139,61,240,0.10)_55%,transparent_78%)]" />
      ) : (
        <video
          ref={ref}
          /* `object-cover` + ancrage à droite : le cadre retire une
             bande gauche du plan, qui est vide. Le rapport d'origine
             est conservé, l'image n'est jamais étirée.

             `h-full!` est indispensable : globals.css pose
             `img, video { height: auto }` HORS de toute couche CSS, et
             le non-layered l'emporte sur `@layer utilities` quelle que
             soit la spécificité. Sans le `!`, la vidéo reprendrait son
             16:9 dans un cadre plus haut — donc aucun recadrage, et une
             bande vide sous l'image. */
          className="absolute inset-0 h-full! w-full object-cover object-right"
          src={src ?? undefined}
          poster={HERO_VIDEO.poster}
          width={HERO_VIDEO.width}
          height={HERO_VIDEO.height}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          disablePictureInPicture
          controls={false}
          tabIndex={-1}
          onError={() => setFailed(true)}
        />
      )}
    </motion.div>
  );
}
