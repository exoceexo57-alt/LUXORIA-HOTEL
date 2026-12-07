import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV } from "../data/site";
import { EASE } from "../lib/motion";
import { Logo } from "./Logo";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50" data-testid="site-header">
      <div className="bg-gold px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-night sm:text-xs" data-testid="demo-notice-bar">
        Site de démonstration — hôtel fictif conçu par BelkaCreator. Tarifs et coordonnées à titre d'exemple.
      </div>
      <div className={`transition-[background-color,backdrop-filter,border-color] duration-500 ${scrolled || open ? "border-b border-gold/15 bg-night/85 backdrop-blur-xl" : "border-b border-transparent bg-transparent"}`}>
        <nav className="container-lux flex h-20 items-center justify-between" aria-label="Navigation principale">
          <Link to="/" data-testid="header-logo-link" aria-label="LUXORIA HOTEL — Accueil">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end
                  data-testid={`nav-link-${n.to === "/" ? "accueil" : n.to.slice(1)}`}
                  className={({ isActive }) => `nav-link text-[13px] tracking-[0.12em] uppercase ${isActive ? "text-gold is-active" : "text-ivory/85 hover:text-ivory"}`}
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <Link to="/chambres#reservation" className="btn-gold hidden sm:inline-flex" data-testid="header-reserve-button">
              Réserver maintenant <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-ivory lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              data-testid="mobile-menu-toggle"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[108px] overflow-y-auto bg-night px-6 pb-10 pt-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            data-testid="mobile-menu"
          >
            <ul className="space-y-2">
              {NAV.map((n, i) => (
                <motion.li key={n.to} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.6, ease: EASE }}>
                  <NavLink
                    to={n.to}
                    end
                    data-testid={`mobile-nav-link-${n.to === "/" ? "accueil" : n.to.slice(1)}`}
                    className={({ isActive }) => `flex items-baseline gap-4 border-b border-gold/10 py-4 font-serif text-3xl ${isActive ? "text-gold" : "text-ivory"}`}
                  >
                    <span className="font-sans text-xs text-gold">0{i + 1}</span>
                    {n.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <Link to="/chambres#reservation" className="btn-gold mt-10 w-full justify-center" data-testid="mobile-reserve-button">
              Réserver maintenant
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
