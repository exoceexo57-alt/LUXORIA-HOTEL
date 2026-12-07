import { motion } from "framer-motion";
import { SERVICES, type Service } from "../data/site";
import { EASE } from "../lib/motion";
import { SectionHeading } from "../components/SectionHeading";

const SPANS = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-2",
];

const Tile = ({ s, i }: { s: Service; i: number }) => {
  const Icon = s.icon;
  const withImage = Boolean(s.image);
  return (
    <motion.article
      className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden border border-night/10 p-7 sm:p-8 ${SPANS[i]} ${withImage ? "text-ivory" : "bg-white text-night"}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, ease: EASE, delay: (i % 3) * 0.08 }}
      data-testid={`service-tile-${s.id}`}
    >
      {withImage && (
        <>
          <img src={s.image} alt={s.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/50 to-night/10" />
        </>
      )}
      <div className="relative flex items-start justify-between">
        <span className={`flex h-12 w-12 items-center justify-center rounded-full border transition-[background-color,color] duration-500 ${withImage ? "border-gold/60 bg-night/40 text-gold backdrop-blur" : "border-gold/40 text-gold-dark group-hover:bg-gold group-hover:text-night"}`}>
          <Icon className="h-5 w-5" strokeWidth={1.4} />
        </span>
        <span className={`text-[11px] uppercase tracking-[0.2em] ${withImage ? "text-ivory/80" : "text-[#4E5D6E]"}`}>{s.detail}</span>
      </div>
      <div className="relative mt-10">
        <h3 className={`font-serif ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{s.title}</h3>
        <p className={`mt-3 max-w-md text-sm leading-relaxed ${withImage ? "text-ivory/85" : "text-[#4E5D6E]"}`}>{s.text}</p>
      </div>
    </motion.article>
  );
};

export const ServicesSection = () => (
  <section className="bg-ivory py-24 sm:py-32" id="services" data-testid="services-section">
    <div className="container-lux">
      <SectionHeading
        index="03"
        eyebrow="Services & expériences"
        title={<>Tout ce qui rend un séjour <em className="text-gold-dark">inoubliable</em>.</>}
        text="De la table du chef au bassin à débordement, chaque service est conçu pour prolonger le sentiment d'exception."
      />
      <div className="mt-16 grid auto-rows-[minmax(260px,auto)] gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <Tile key={s.id} s={s} i={i} />
        ))}
      </div>
    </div>
  </section>
);
