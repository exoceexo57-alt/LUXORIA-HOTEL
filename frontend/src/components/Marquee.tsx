const WORDS = ["Art de vivre", "Suites d'exception", "Haute gastronomie", "Havre de sérénité", "Luxury, Comfort & Excellence"];

export const Marquee = () => {
  const row = (
    <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden="true">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-12 whitespace-nowrap">
          <span className="font-serif text-3xl italic text-ivory/90 sm:text-5xl">{w}</span>
          <span className="h-2 w-2 rotate-45 bg-gold" />
        </span>
      ))}
    </div>
  );
  return (
    <section className="overflow-hidden border-y border-gold/20 bg-night-deep py-8 sm:py-10" data-testid="editorial-marquee" aria-label="Valeurs de la maison">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </section>
  );
};
