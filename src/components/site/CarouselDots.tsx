"use client";

/* Pagination tactile partagée par les deux carousels.
   Cible de 44px de haut (recommandation tactile) alors que le point
   lui-même reste fin. Masquée au clavier-desktop où les flèches et le
   défilement suffisent. */
export function CarouselDots({
  count,
  active,
  onSelect,
  label,
  className = "lg:hidden",
}: {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  label: (index: number) => string;
  className?: string;
}) {
  return (
    <div className={`mt-4 flex justify-center gap-1 ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={label(i)}
          aria-current={active === i}
          className="grid h-11 w-8 place-items-center"
        >
          <span
            className={`block h-1.5 rounded-full transition-all duration-300 ${
              active === i ? "w-6 bg-volt" : "w-1.5 bg-white/25"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
