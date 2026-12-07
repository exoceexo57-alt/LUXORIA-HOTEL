import { ROOMS } from "../data/site";

export type Booking = {
  name: string;
  email: string;
  phone: string;
  arrival: string;
  departure: string;
  adults: number;
  children: number;
  roomId: string;
  requests: string;
};

export type Errors = Partial<Record<keyof Booking, string>>;

const DAY = 86400000;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[0-9\s().-]{8,20}$/;

export const toISO = (d: Date) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};

export const todayISO = () => toISO(new Date());
export const addDaysISO = (iso: string, n: number) => toISO(new Date(new Date(`${iso}T12:00:00`).getTime() + n * DAY));

export const nightsBetween = (a: string, b: string) => {
  if (!a || !b) return 0;
  const n = Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / DAY);
  return n > 0 ? n : 0;
};

export const validateBooking = (b: Booking): Errors => {
  const e: Errors = {};
  const room = ROOMS.find((r) => r.id === b.roomId);
  if (b.name.trim().length < 2) e.name = "Veuillez indiquer votre nom complet.";
  if (!EMAIL_RE.test(b.email.trim())) e.email = "Adresse e-mail invalide.";
  if (!PHONE_RE.test(b.phone.trim())) e.phone = "Numéro de téléphone invalide (8 à 20 chiffres).";
  if (!b.arrival) e.arrival = "Choisissez une date d'arrivée.";
  else if (b.arrival < todayISO()) e.arrival = "La date d'arrivée ne peut pas être passée.";
  if (!b.departure) e.departure = "Choisissez une date de départ.";
  else if (b.arrival && nightsBetween(b.arrival, b.departure) < 1) e.departure = "Le départ doit être après l'arrivée.";
  else if (b.arrival && nightsBetween(b.arrival, b.departure) > 30) e.departure = "Séjour limité à 30 nuits dans ce simulateur.";
  if (b.adults < 1) e.adults = "Au moins 1 adulte.";
  if (b.children < 0) e.children = "Nombre invalide.";
  if (!room) e.roomId = "Choisissez un type de chambre.";
  else if (b.adults > room.maxAdults) e.adults = `Maximum ${room.maxAdults} adulte(s) pour cette chambre.`;
  else if (b.adults + b.children > room.maxGuests) e.children = `Capacité maximale : ${room.maxGuests} personne(s).`;
  if (b.requests.length > 500) e.requests = "500 caractères maximum.";
  return e;
};
