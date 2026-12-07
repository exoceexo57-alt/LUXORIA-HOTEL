import Lenis from "lenis";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const lenisRef: { current: Lenis | null } = { current: null };

export const scrollToTarget = (target: string | number | HTMLElement) => {
  if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -90, duration: 1.4 });
  else if (typeof target === "number") window.scrollTo({ top: target });
  else {
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: "smooth" });
  }
};
