import { IMAGES, ROOMS } from "../data/site";
import { PageHero } from "../sections/PageHero";
import { AboutSection } from "../sections/AboutSection";
import { RoomsSection } from "../sections/RoomsSection";
import { ServicesSection } from "../sections/ServicesSection";
import { GallerySection } from "../sections/GallerySection";
import { ReservationSection } from "../sections/ReservationSection";
import { ContactSection } from "../sections/ContactSection";
import { CtaBand } from "../sections/CtaBand";
import { Marquee } from "../components/Marquee";
import { usePageMeta } from "../components/usePageMeta";

export const AboutPage = () => {
  usePageMeta("À propos", "Philosophie, environnement et engagement de LUXORIA HOTEL, hôtel de luxe contemporain fictif.");
  return (
    <>
      <PageHero eyebrow="À propos" title="Une maison" accent="d'exception." text="Un refuge contemporain où l'architecture, la lumière et le service composent une hospitalité rare." image={IMAGES.lobby} />
      <AboutSection showLink={false} />
      <Marquee />
      <CtaBand />
    </>
  );
};

export const RoomsPage = () => {
  usePageMeta("Chambres & suites", "Chambre Standard, Deluxe, Suite Executive et Suite Présidentielle. Tarifs indicatifs d'exemple et simulateur de réservation.");
  return (
    <>
      <PageHero eyebrow="Chambres & suites" title="Le repos," accent="élevé en art." text="Quatre catégories, une même exigence de confort. Tarifs fictifs donnés à titre d'exemple." image={ROOMS[3].image} />
      <RoomsSection hasForm />
      <ReservationSection />
    </>
  );
};

export const ServicesPage = () => {
  usePageMeta("Services", "Restaurant gastronomique, piscine, Wi-Fi haut débit, parking sécurisé, service en chambre et salle de conférence.");
  return (
    <>
      <PageHero eyebrow="Services" title="Chaque détail," accent="une attention." text="Gastronomie, détente, travail et sérénité : des services pensés pour chaque moment du séjour." image={IMAGES.restaurant} />
      <ServicesSection />
      <CtaBand />
    </>
  );
};

export const GalleryPage = () => {
  usePageMeta("Galerie", "Galerie photo de LUXORIA HOTEL : l'hôtel, les chambres, le restaurant et les espaces de détente.");
  return (
    <>
      <PageHero eyebrow="Galerie" title="Regards" accent="sur Luxoria." text="Une promenade visuelle à travers nos espaces. Filtrez par thème et ouvrez chaque image en grand." image={IMAGES.pool} />
      <GallerySection />
    </>
  );
};

export const ContactPage = () => {
  usePageMeta("Contact", "Coordonnées de démonstration, formulaire de contact et carte de localisation de LUXORIA HOTEL.");
  return (
    <>
      <PageHero eyebrow="Contact" title="À votre" accent="écoute." text="Une question, un événement, un séjour sur mesure ? Écrivez-nous. Coordonnées fictives à titre d'exemple." image={IMAGES.lounge} />
      <ContactSection />
    </>
  );
};
