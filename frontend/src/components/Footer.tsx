import { Link } from "react-router-dom";
import { Instagram, Facebook, Linkedin, MapPin, Phone, Mail } from "lucide-react";
import { NAV, SITE } from "../data/site";
import { Logo } from "./Logo";

const SOCIALS = [
  { label: "Instagram", icon: Instagram },
  { label: "Facebook", icon: Facebook },
  { label: "LinkedIn", icon: Linkedin },
];

export const Footer = () => (
  <footer className="relative overflow-hidden bg-night-deep text-ivory" data-testid="site-footer">
    <div className="container-lux pt-20 sm:pt-28">
      <p className="font-serif text-[18vw] leading-[0.8] tracking-tight text-ivory/[0.06] lg:text-[13rem]" aria-hidden="true">
        Luxoria
      </p>
      <div className="mt-12 grid gap-12 border-t border-gold/20 pt-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#B8C4D2]">{SITE.slogan} Une maison fictive imaginée pour illustrer l'excellence hôtelière.</p>
        </div>
        <div className="lg:col-span-2">
          <p className="eyebrow">Navigation</p>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-ivory/80 transition-colors hover:text-gold" data-testid={`footer-link-${n.to === "/" ? "accueil" : n.to.slice(1)}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow">Coordonnées (démo)</p>
          <ul className="mt-5 space-y-4 text-sm text-ivory/80">
            <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-gold" />{SITE.address}</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-gold" />{SITE.phone}</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-gold" />{SITE.email}</li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow">Réseaux sociaux</p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href="#top"
                onClick={(e) => e.preventDefault()}
                aria-label={`${label} (lien de démonstration)`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-ivory transition-[background-color,color] duration-300 hover:bg-gold hover:text-night"
                data-testid={`footer-social-${label.toLowerCase()}`}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#B8C4D2]">Liens de démonstration, non actifs.</p>
        </div>
      </div>
      <div className="mt-16 flex flex-col gap-3 border-t border-gold/10 py-8 text-xs text-[#B8C4D2] sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} LUXORIA HOTEL — établissement fictif. Données, tarifs et coordonnées à titre d'exemple.</p>
        <p data-testid="footer-credit">Conception & développement : <span className="text-gold">BelkaCreator</span></p>
      </div>
    </div>
  </footer>
);
