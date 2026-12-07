import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Plus, ArrowRight } from "lucide-react";
import { GALLERY, GALLERY_FILTERS } from "../data/site";
import { EASE } from "../lib/motion";
import { SectionHeading } from "../components/SectionHeading";

type Item = (typeof GALLERY)[number];

const Lightbox = ({ items, index, onClose, onMove }: { items: Item[]; index: number; onClose: () => void; onMove: (d: number) => void }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onMove]);
  const item = items[index];
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col bg-night/95 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      data-testid="gallery-lightbox"
      data-lenis-prevent
    >
      <div className="flex items-center justify-between px-5 py-5 text-ivory sm:px-10">
        <p className="text-sm tracking-[0.2em] text-gold">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
        <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 hover:bg-gold hover:text-night" aria-label="Fermer" data-testid="lightbox-close-button">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence initial={false}>
          <motion.img
            key={item.id}
            src={item.image}
            alt={item.title}
            className="absolute max-h-[72vh] max-w-[92vw] object-contain sm:max-w-[80vw]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            data-testid="lightbox-image"
          />
        </AnimatePresence>
        <button type="button" onClick={() => onMove(-1)} className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-night/60 text-ivory hover:bg-gold hover:text-night sm:left-8" aria-label="Image précédente" data-testid="lightbox-prev-button">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => onMove(1)} className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-night/60 text-ivory hover:bg-gold hover:text-night sm:right-8" aria-label="Image suivante" data-testid="lightbox-next-button">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <p className="px-5 py-6 text-center font-serif text-xl italic text-ivory" data-testid="lightbox-caption">{item.title}</p>
    </motion.div>
  );
};

export const GallerySection = ({ limit }: { limit?: number }) => {
  const [filter, setFilter] = useState<(typeof GALLERY_FILTERS)[number]["id"]>("tous");
  const [active, setActive] = useState<number | null>(null);
  const filtered = GALLERY.filter((g) => filter === "tous" || g.category === filter);
  const items = limit ? filtered.slice(0, limit) : filtered;

  const move = useCallback((d: number) => setActive((a) => (a === null ? a : (a + d + items.length) % items.length)), [items.length]);
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section className="bg-night py-24 sm:py-32" id="galerie" data-testid="gallery-section">
      <div className="container-lux">
        <SectionHeading dark index="04" eyebrow="Galerie" title={<>Instants <em className="text-gold">choisis</em>.</>} text="L'hôtel, les chambres, la table et les espaces de détente. Cliquez sur une image pour l'agrandir." />
        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filtrer la galerie">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-[background-color,color,border-color] duration-300 ${filter === f.id ? "border-gold bg-gold text-night" : "border-gold/30 text-ivory/85 hover:border-gold"}`}
              data-testid={`gallery-filter-${f.id}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <motion.div layout className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button
                layout
                key={g.id}
                type="button"
                onClick={() => setActive(i)}
                className={`group relative overflow-hidden text-left ${i % 5 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"} lg:aspect-[4/3.4]`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.6, ease: EASE }}
                aria-label={`Agrandir : ${g.title}`}
                data-testid={`gallery-item-${g.id}`}
              >
                <img src={g.image} alt={g.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.07]" />
                <span className="absolute inset-0 bg-night/0 transition-colors duration-500 group-hover:bg-night/45" />
                <span className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 bg-gradient-to-t from-night/85 to-transparent p-5">
                  <span className="font-serif text-lg text-ivory">{g.title}</span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold transition-transform duration-500 group-hover:rotate-90">
                    <Plus className="h-4 w-4" />
                  </span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        {limit && (
          <Link to="/galerie" className="link-underline mt-12 inline-flex items-center text-sm uppercase tracking-[0.2em] text-ivory" data-testid="gallery-see-all-link">
            Voir toute la galerie <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        )}
      </div>
      <AnimatePresence>{active !== null && items[active] && <Lightbox items={items} index={active} onClose={close} onMove={move} />}</AnimatePresence>
    </section>
  );
};
