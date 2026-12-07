import { motion } from "framer-motion";
import { MaskLine } from "../components/Reveal";
import { EASE } from "../lib/motion";

type Props = { eyebrow: string; title: string; accent: string; text: string; image: string };

export const PageHero = ({ eyebrow, title, accent, text, image }: Props) => (
  <section className="relative overflow-hidden bg-night pb-16 pt-44 sm:pb-24 sm:pt-52" data-testid="page-hero">
    <motion.img
      src={image}
      alt=""
      aria-hidden="true"
      className="absolute inset-0 h-full w-full object-cover opacity-35"
      initial={{ scale: 1.2 }}
      animate={{ scale: 1 }}
      transition={{ duration: 2.2, ease: EASE }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/40" />
    <div className="container-lux relative">
      <p className="eyebrow flex items-center gap-4"><span className="h-px w-12 bg-gold" />{eyebrow}</p>
      <h1 className="mt-6 font-serif text-5xl leading-[1.02] text-ivory sm:text-6xl lg:text-7xl" data-testid="page-hero-title">
        <MaskLine delay={0.2}>{title}</MaskLine>
        <MaskLine delay={0.35} className="italic text-gold">{accent}</MaskLine>
      </h1>
      <motion.p
        className="mt-8 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1, ease: EASE }}
      >
        {text}
      </motion.p>
    </div>
  </section>
);
