import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { IMAGES } from "../data/site";
import { EASE } from "../lib/motion";
import { MaskLine } from "../components/Reveal";

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-night" data-testid="hero-section">
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <motion.img
          src={IMAGES.hero}
          alt="Façade et piscine de l'hôtel LUXORIA au crépuscule"
          className="h-[115%] w-full object-cover"
          initial={{ scale: 1.25, clipPath: "inset(12% 18% 12% 18%)" }}
          animate={{ scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 2, ease: EASE }}
          fetchPriority="high"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/30 to-night" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_70%,rgba(16,29,43,0.85),transparent_60%)]" />

      <motion.div style={{ y: textY, opacity: fade }} className="container-lux relative flex h-full flex-col justify-end pb-16 pt-32 sm:pb-24">
        <motion.p className="eyebrow flex items-center gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }}>
          <span className="h-px w-12 bg-gold" /> Luxury, Comfort & Excellence.
        </motion.p>
        <h1 className="mt-6 max-w-5xl font-serif text-[2.7rem] leading-[1.02] text-ivory sm:text-6xl lg:text-7xl xl:text-[5.6rem]" data-testid="hero-title">
          <MaskLine delay={0.5}>Une expérience</MaskLine>
          <MaskLine delay={0.65} className="italic text-gold">exceptionnelle</MaskLine>
          <MaskLine delay={0.8}>commence ici.</MaskLine>
        </h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.p
            className="max-w-md text-base leading-relaxed text-ivory/85 sm:text-lg lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1, ease: EASE }}
          >
            Découvrez un univers où élégance, confort et hospitalité se rencontrent.
          </motion.p>
          <motion.div
            className="flex flex-col gap-3 sm:flex-row lg:col-span-7 lg:justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 1, ease: EASE }}
          >
            <Link to="/chambres" className="btn-outline justify-center" data-testid="hero-discover-rooms-button">
              Découvrir nos chambres
            </Link>
            <Link to="/chambres#reservation" className="btn-gold justify-center" data-testid="hero-reserve-now-button">
              Réserver maintenant <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
        <div className="mt-14 hidden items-center gap-4 text-xs uppercase tracking-[0.3em] text-ivory/70 sm:flex">
          <ArrowDown className="h-4 w-4 animate-bounce text-gold" /> Faire défiler
        </div>
      </motion.div>
    </section>
  );
};
