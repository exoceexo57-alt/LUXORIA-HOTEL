# LUXORIA HOTEL — PRD

## Original problem statement
Site vitrine hôtelier premium pour l'hôtel fictif LUXORIA HOTEL (portfolio BelkaCreator). Slogan « Luxury, Comfort & Excellence. ». Couleurs #101D2B, #C5A46D, #F7F4EE, #FFFFFF ; Playfair Display + Inter. Header (Accueil, À propos, Chambres, Services, Galerie, Contact, Réserver maintenant, menu mobile), Hero (« Une expérience exceptionnelle commence ici. »), À propos, 4 chambres (Standard, Deluxe, Suite Executive, Suite Présidentielle) avec photo/prix fictif/capacité/équipements/Réserver, Services (restaurant, piscine, Wi-Fi, parking, room service, conférence), Galerie interactive, formulaire de réservation validé avec calcul nuits/total, Contact (coordonnées démo, formulaire, carte configurable), Footer. SEO, accessibilité, chargement optimisé. Ne jamais prétendre qu'une réservation est confirmée. Données fictives signalées. React + TypeScript, Tailwind, Lucide React. Choix utilisateur : démo sans enregistrement, devise USD, pas de backend/BDD/admin, bouton de demande via WhatsApp, pages Accueil/À propos/Chambres/Services/Galerie/Contact, aucun faux avis.

## Architecture
- Frontend only: CRA + craco, TypeScript (.tsx), Tailwind, framer-motion, lenis, lucide-react, sonner.
- `src/data/site.ts` = all content/config (rooms, prices, services, gallery, contact, `whatsappNumber`, `mapQuery`).
- `src/lib/booking.ts` validation + nights calc; sections in `src/sections`, pages in `src/pages`.
- Backend untouched/unused.

## Implemented (2026-12-07)
- 6 routed pages + 404, sticky glass header, demo notice bar, full-screen mobile menu
- Hero with masked line reveal, clip-path image open, scroll parallax; editorial marquee; Lenis smooth scroll
- Rooms (preselect via ?chambre=), services bento, gallery filters + keyboard lightbox
- Reservation simulator: validation, nights/total USD, never "confirmed", WhatsApp prefilled message
- Contact form (UI-only validation + toast), configurable Google Maps embed
- SEO: lang fr, meta/OG/Twitter, JSON-LD Hotel (fictif), per-page titles, robots.txt, SVG favicon/logo

## Backlog
- P1: Real WhatsApp number in site.ts; optional language toggle (EN)
- P2: Sitemap once domain known; self-hosted optimized images
