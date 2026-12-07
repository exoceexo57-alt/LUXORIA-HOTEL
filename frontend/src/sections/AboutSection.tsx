import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Gem, Leaf, HeartHandshake } from "lucide-react";
import { IMAGES } from "../data/site";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const PILLARS = [
  { icon: Gem, title: "Philosophie", text: "Une hospitalité discrète et attentive, où chaque détail est pensé pour l'émotion." },
  { icon: Leaf, title: "Environnement", text: "Des jardins, de l'eau et de la lumière : un écrin calme, à l'écart de l'agitation." },
  { icon: HeartHandshake, title: "Engagement", text: "La satisfaction de nos hôtes guide chaque geste, de l'arrivée au départ." },
];

export const AboutSection = ({ showLink = true }: { showLink?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section className="bg-ivory py-24 sm:py-32" id="a-propos" data-testid="about-section">
      <div className="container-lux">
        <SectionHeading
          index="01"
          eyebrow="La maison"
          title={<>L'art de recevoir, <em className="text-gold-dark">réinventé</em> avec élégance.</>}
          text="LUXORIA HOTEL est une adresse imaginée comme un refuge contemporain : architecture épurée, matières nobles et service sur mesure pour des séjours inoubliables."
        />
        <div ref={ref} className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="arch-frame relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/4.2]">
              <motion.img src={IMAGES.lobby} alt="Grand hall lumineux de l'hôtel" className="absolute inset-0 h-[116%] w-full object-cover" style={{ y }} loading="lazy" />
            </div>
          </Reveal>
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={IMAGES.lounge} alt="Salon de réception sous un lustre" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
            <ul className="space-y-7">
              {PILLARS.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={0.1 * i}>
                  <li className="flex gap-5 border-t border-night/10 pt-6">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.4} />
                    <div>
                      <h3 className="font-serif text-xl text-night">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4E5D6E]">{text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
            {showLink && (
              <Link to="/a-propos" className="link-underline self-start text-sm uppercase tracking-[0.2em] text-night" data-testid="about-learn-more-link">
                Découvrir la maison <ArrowRight className="ml-2 inline h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
