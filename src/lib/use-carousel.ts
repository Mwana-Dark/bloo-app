"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* Pilote une piste à défilement horizontal (scroll-snap natif).
   L'index actif et les butées viennent d'un IntersectionObserver dont
   la racine est la piste elle-même : aucun écouteur de scroll global,
   donc rien qui tourne à chaque frame de la page. */
export function useCarousel<T extends HTMLElement = HTMLUListElement>() {
  const track = useRef<T>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-slide]"));
    const io = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) setActive(items.indexOf(best.target as HTMLElement));
      },
      { root: el, threshold: [0.5, 0.75] },
    );
    items.forEach((i) => io.observe(i));

    const readBounds = () => {
      const max = el.scrollWidth - el.clientWidth;
      setAtStart(el.scrollLeft <= 8);
      setAtEnd(max <= 8 || el.scrollLeft >= max - 8);
    };
    readBounds();
    el.addEventListener("scroll", readBounds, { passive: true });
    const ro = new ResizeObserver(readBounds);
    ro.observe(el);

    return () => {
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("scroll", readBounds);
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const el = track.current;
    const item = el?.querySelectorAll<HTMLElement>("[data-slide]")[index];
    if (el && item) {
      el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: "smooth" });
    }
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    const amount = card
      ? card.getBoundingClientRect().width + 24
      : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }, []);

  return { track, active, atStart, atEnd, goTo, step };
}
