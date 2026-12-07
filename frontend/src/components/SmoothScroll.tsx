import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { lenisRef, scrollToTarget } from "../lib/motion";

export const SmoothScroll = () => {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!hash) {
      lenisRef.current?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
      return;
    }
    const t = setTimeout(() => {
      const el = document.querySelector(hash) as HTMLElement | null;
      if (el) scrollToTarget(el);
    }, 120);
    return () => clearTimeout(t);
  }, [pathname, hash, search]);

  return null;
};
