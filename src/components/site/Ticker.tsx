const ITEMS = [
  "Vidéos 9:16",
  "Images 4:5",
  "3 accroches par vidéo",
  "Sous-titres incrustés",
  "Droits de diffusion inclus",
  "Meta · TikTok · Reels",
  "Concept validé avant production",
  "Prix fixes",
];

/* Bandeau jaune incliné : rappelle en continu ce que contient une pub. */
export function Ticker() {
  const row = (hidden?: boolean) => (
    <ul
      aria-hidden={hidden}
      className="flex shrink-0 animate-marquee items-center gap-[var(--gap)] pr-[var(--gap)] [--duration:36s]"
    >
      {ITEMS.map((t) => (
        <li key={t} className="flex items-center gap-[var(--gap)] whitespace-nowrap">
          <span className="font-display text-xl font-extrabold text-marine sm:text-2xl">{t}</span>
          <span aria-hidden className="inline-block size-0 border-y-[7px] border-l-[12px] border-y-transparent border-l-marine" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative z-10 -my-2 -ml-[5%] w-[110%] -rotate-[1.5deg] bg-sun py-4 shadow-[0_10px_40px_rgba(255,210,63,0.2)] [--gap:2.25rem]">
      <div className="flex overflow-hidden">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}
