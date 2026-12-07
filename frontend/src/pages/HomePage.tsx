import { Hero } from "../sections/Hero";
import { Marquee } from "../components/Marquee";
import { AboutSection } from "../sections/AboutSection";
import { RoomsSection } from "../sections/RoomsSection";
import { ServicesSection } from "../sections/ServicesSection";
import { GallerySection } from "../sections/GallerySection";
import { ReservationSection } from "../sections/ReservationSection";
import { CtaBand } from "../sections/CtaBand";
import { usePageMeta } from "../components/usePageMeta";

export default function HomePage() {
  usePageMeta("Luxury, Comfort & Excellence", "LUXORIA HOTEL, hôtel de luxe contemporain fictif : chambres et suites, restaurant gastronomique, piscine et services haut de gamme. Démonstration BelkaCreator.");
  return (
    <>
      <Hero />
      <Marquee />
      <AboutSection />
      <RoomsSection hasForm />
      <ServicesSection />
      <GallerySection limit={6} />
      <ReservationSection />
      <CtaBand />
    </>
  );
}
