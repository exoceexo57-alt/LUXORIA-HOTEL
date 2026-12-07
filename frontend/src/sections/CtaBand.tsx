import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { IMAGES } from "../data/site";
import { Reveal } from "../components/Reveal";

export const CtaBand = () => (
  <section className="relative overflow-hidden bg-night py-28 sm:py-40" data-testid="cta-band">
    <img src={IMAGES.lagoon} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" />
    <div className="absolute inset-0 bg-gradient-to-r from-night via-night/80 to-night/30" />
    <Reveal className="container-lux relative">
      <p className="eyebrow">Votre séjour vous attend</p>
      <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.05] text-ivory sm:text-5xl lg:text-6xl">
        Réservez l'instant, <em className="text-gold">nous</em> nous occupons du reste.
      </h2>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link to="/chambres#reservation" className="btn-gold justify-center" data-testid="cta-reserve-button">Réserver maintenant <ArrowUpRight className="h-4 w-4" /></Link>
        <Link to="/contact" className="btn-outline justify-center" data-testid="cta-contact-button">Nous contacter</Link>
      </div>
    </Reveal>
  </section>
);
