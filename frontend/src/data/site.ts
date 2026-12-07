import type { LucideIcon } from "lucide-react";
import { UtensilsCrossed, Waves, Wifi, ShieldCheck, ConciergeBell, Presentation } from "lucide-react";

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?crop=entropy&cs=srgb&fm=jpg&q=80&w=${w}&auto=format&fit=crop`;

export const SITE = {
  name: "LUXORIA HOTEL",
  slogan: "Luxury, Comfort & Excellence.",
  agency: "BelkaCreator",
  // Laissez vide pour que WhatsApp propose de choisir le destinataire. Format : indicatif + numéro, sans « + ».
  whatsappNumber: "",
  // Adresse affichée sur la carte, modifiable librement.
  mapQuery: "Paris, France",
  address: "[Adresse fictive] 12 Avenue de l'Exemple, Ville Démo",
  phone: "+00 0 00 00 00 00",
  email: "contact@luxoria-hotel.example",
  hours: "Réception ouverte 24h/24 (exemple)",
  currency: "USD",
};

export const NAV = [
  { label: "Accueil", to: "/" },
  { label: "À propos", to: "/a-propos" },
  { label: "Chambres", to: "/chambres" },
  { label: "Services", to: "/services" },
  { label: "Galerie", to: "/galerie" },
  { label: "Contact", to: "/contact" },
];

export const IMAGES = {
  hero: img("1628024420612-4640108b4902", 2200),
  lobby: img("1720540244592-b4124532b318", 1400),
  lounge: img("1677129667171-92abd8740fa3", 1400),
  lagoon: img("1526786220381-1d21eedf92bf", 1600),
  pool: img("1561501900-3701fa6a0864", 1600),
  restaurant: img("1651842462716-9829733957b6", 1600),
  table: img("1744776411221-702f2848b0b2", 1400),
  loungers: img("1549294413-26f195200c16", 1400),
};

export type Room = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  capacity: string;
  maxAdults: number;
  maxGuests: number;
  surface: string;
  image: string;
  amenities: string[];
  description: string;
};

export const ROOMS: Room[] = [
  {
    id: "standard",
    name: "Chambre Standard",
    tagline: "Quiétude feutrée",
    price: 220,
    capacity: "2 adultes",
    maxAdults: 2,
    maxGuests: 2,
    surface: "32 m²",
    image: img("1792744837464-49d763abcd17", 1200),
    amenities: ["Lit Queen Size", "Wi-Fi haut débit", "Douche à l'italienne", "Machine à café"],
    description: "Un cocon baigné de lumière naturelle, pensé pour les séjours alliant sérénité et modernité discrète.",
  },
  {
    id: "deluxe",
    name: "Chambre Deluxe",
    tagline: "Vue & salon de détente",
    price: 380,
    capacity: "2 adultes + 1 enfant",
    maxAdults: 2,
    maxGuests: 3,
    surface: "48 m²",
    image: img("1758448755969-8791367cf5c5", 1200),
    amenities: ["Lit King Size", "Balcon privatif", "Baignoire îlot", "Mini-bar"],
    description: "Ampleur, matières nobles et larges baies vitrées pour une contemplation intemporelle.",
  },
  {
    id: "executive",
    name: "Suite Executive",
    tagline: "Prestige & salon privé",
    price: 650,
    capacity: "3 personnes",
    maxAdults: 3,
    maxGuests: 3,
    surface: "75 m²",
    image: img("1776763018972-588e27bf6511", 1200),
    amenities: ["Salon séparé", "Espace bureau", "Dressing", "Accès lounge"],
    description: "Une suite pensée pour les voyageurs exigeants, entre productivité sereine et art de vivre.",
  },
  {
    id: "presidentielle",
    name: "Suite Présidentielle",
    tagline: "L'apogée de la maison",
    price: 1200,
    capacity: "4 personnes",
    maxAdults: 4,
    maxGuests: 4,
    surface: "140 m²",
    image: img("1791535767743-973782ed3f40", 1200),
    amenities: ["Majordome dédié", "Terrasse & jacuzzi", "Salle à manger privée", "Transfert privé"],
    description: "Des volumes somptueux, des finitions d'exception et un service entièrement sur mesure.",
  },
];

export type Service = {
  id: string;
  title: string;
  text: string;
  detail: string;
  icon: LucideIcon;
  image?: string;
};

export const SERVICES: Service[] = [
  {
    id: "restaurant",
    title: "Restaurant gastronomique",
    text: "Une cuisine d'auteur qui célèbre les produits de saison, servie sous un lustre de cristal.",
    detail: "Déjeuner & dîner",
    icon: UtensilsCrossed,
    image: IMAGES.restaurant,
  },
  {
    id: "piscine",
    title: "Piscine à débordement",
    text: "Un bassin miroir chauffé, bordé de transats en teck et de cabanas privatives.",
    detail: "7h — 22h",
    icon: Waves,
    image: IMAGES.pool,
  },
  { id: "wifi", title: "Wi-Fi haut débit", text: "Une connexion fibre sécurisée dans tout l'établissement.", detail: "Inclus", icon: Wifi },
  { id: "parking", title: "Parking sécurisé", text: "Stationnement surveillé et service voiturier.", detail: "24h/24", icon: ShieldCheck },
  {
    id: "room-service",
    title: "Service en chambre",
    text: "Une carte raffinée servie à toute heure, avec la discrétion d'un maître d'hôtel.",
    detail: "Disponible 24h/24",
    icon: ConciergeBell,
  },
  {
    id: "conference",
    title: "Salle de conférence",
    text: "Des espaces modulables, équipés pour réunions, séminaires et réceptions privées.",
    detail: "Sur demande",
    icon: Presentation,
  },
];

export type GalleryCategory = "hotel" | "chambres" | "restaurant" | "detente";

export const GALLERY_FILTERS: { id: "tous" | GalleryCategory; label: string }[] = [
  { id: "tous", label: "Tout" },
  { id: "hotel", label: "L'hôtel" },
  { id: "chambres", label: "Chambres" },
  { id: "restaurant", label: "Restaurant" },
  { id: "detente", label: "Détente" },
];

export const GALLERY: { id: string; category: GalleryCategory; title: string; image: string }[] = [
  { id: "g1", category: "hotel", title: "Façade & piscine au crépuscule", image: IMAGES.hero },
  { id: "g2", category: "chambres", title: "Chambre Deluxe", image: ROOMS[1].image },
  { id: "g3", category: "restaurant", title: "La salle du restaurant", image: IMAGES.restaurant },
  { id: "g4", category: "detente", title: "Transats au bord de l'eau", image: IMAGES.loungers },
  { id: "g5", category: "hotel", title: "Le grand hall", image: IMAGES.lobby },
  { id: "g6", category: "chambres", title: "Chambre Standard", image: ROOMS[0].image },
  { id: "g7", category: "detente", title: "Bassin d'horizon", image: IMAGES.pool },
  { id: "g8", category: "restaurant", title: "Art de la table", image: IMAGES.table },
  { id: "g9", category: "chambres", title: "Suite Présidentielle", image: ROOMS[3].image },
  { id: "g10", category: "hotel", title: "Promenade du lagon", image: IMAGES.lagoon },
  { id: "g11", category: "chambres", title: "Suite Executive", image: ROOMS[2].image },
  { id: "g12", category: "hotel", title: "Salon de réception", image: IMAGES.lounge },
];

export const formatUSD = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const whatsappLink = (text: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
