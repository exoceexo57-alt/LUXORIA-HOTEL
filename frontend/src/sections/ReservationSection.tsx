import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Info, MessageCircle, CalendarDays, CheckCircle2 } from "lucide-react";
import { ROOMS, formatUSD, whatsappLink } from "../data/site";
import { addDaysISO, nightsBetween, todayISO, validateBooking, type Booking, type Errors } from "../lib/booking";
import { Field } from "../components/Field";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

const initial = (roomId: string): Booking => ({
  name: "",
  email: "",
  phone: "",
  arrival: addDaysISO(todayISO(), 1),
  departure: addDaysISO(todayISO(), 4),
  adults: 2,
  children: 0,
  roomId,
  requests: "",
});

const buildMessage = (b: Booking, nights: number, total: number) => {
  const room = ROOMS.find((r) => r.id === b.roomId);
  return [
    "Bonjour LUXORIA HOTEL, je souhaite faire une demande de réservation (site de démonstration) :",
    `• Nom : ${b.name}`,
    `• E-mail : ${b.email}`,
    `• Téléphone : ${b.phone}`,
    `• Chambre : ${room?.name ?? ""}`,
    `• Arrivée : ${b.arrival} — Départ : ${b.departure} (${nights} nuit${nights > 1 ? "s" : ""})`,
    `• Adultes : ${b.adults} — Enfants : ${b.children}`,
    `• Estimation indicative : ${formatUSD(total)}`,
    b.requests ? `• Demandes : ${b.requests}` : "",
  ].filter(Boolean).join("\n");
};

export const ReservationSection = () => {
  const [params] = useSearchParams();
  const paramRoom = params.get("chambre");
  const [form, setForm] = useState<Booking>(() => initial(ROOMS.some((r) => r.id === paramRoom) ? (paramRoom as string) : ROOMS[1].id));
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (paramRoom && ROOMS.some((r) => r.id === paramRoom)) setForm((f) => ({ ...f, roomId: paramRoom }));
  }, [paramRoom]);

  const room = ROOMS.find((r) => r.id === form.roomId) ?? ROOMS[0];
  const nights = nightsBetween(form.arrival, form.departure);
  const total = nights * room.price;
  const message = useMemo(() => buildMessage(form, nights, total), [form, nights, total]);

  const set = <K extends keyof Booking>(k: K, v: Booking[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setSubmitted(false);
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateBooking(form);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`res-${first}`)?.focus();
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  };

  const input = (k: keyof Booking) =>
    `input-lux ${errors[k] ? "border-[#A3341F]" : ""}`;
  const aria = (k: keyof Booking) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `res-${k}-error` : undefined });

  return (
    <section className="bg-ivory py-24 sm:py-32" id="reservation" data-testid="reservation-section">
      <div className="container-lux">
        <SectionHeading
          index="05"
          eyebrow="Réservation"
          title={<>Préparez votre <em className="text-gold-dark">séjour</em>.</>}
          text="Simulateur de démonstration : aucune réservation n'est enregistrée ni confirmée. Votre demande peut être transmise par WhatsApp."
        />
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <form noValidate onSubmit={onSubmit} className="grid gap-x-6 gap-y-7 border border-night/10 bg-white p-6 sm:grid-cols-2 sm:p-10" data-testid="reservation-form" aria-label="Formulaire de demande de réservation">
              <Field id="res-name" label="Nom complet *" error={errors.name} className="sm:col-span-2">
                <input id="res-name" className={input("name")} value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" {...aria("name")} data-testid="reservation-name-input" />
              </Field>
              <Field id="res-email" label="Adresse e-mail *" error={errors.email}>
                <input id="res-email" type="email" className={input("email")} value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" {...aria("email")} data-testid="reservation-email-input" />
              </Field>
              <Field id="res-phone" label="Téléphone *" error={errors.phone}>
                <input id="res-phone" type="tel" className={input("phone")} value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" placeholder="+33 6 00 00 00 00" {...aria("phone")} data-testid="reservation-phone-input" />
              </Field>
              <Field id="res-arrival" label="Date d'arrivée *" error={errors.arrival}>
                <input id="res-arrival" type="date" min={todayISO()} className={input("arrival")} value={form.arrival} onChange={(e) => set("arrival", e.target.value)} {...aria("arrival")} data-testid="reservation-arrival-input" />
              </Field>
              <Field id="res-departure" label="Date de départ *" error={errors.departure}>
                <input id="res-departure" type="date" min={form.arrival ? addDaysISO(form.arrival, 1) : todayISO()} className={input("departure")} value={form.departure} onChange={(e) => set("departure", e.target.value)} {...aria("departure")} data-testid="reservation-departure-input" />
              </Field>
              <Field id="res-adults" label="Adultes *" error={errors.adults}>
                <select id="res-adults" className={input("adults")} value={form.adults} onChange={(e) => set("adults", Number(e.target.value))} {...aria("adults")} data-testid="reservation-adults-select">
                  {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </Field>
              <Field id="res-children" label="Enfants" error={errors.children}>
                <select id="res-children" className={input("children")} value={form.children} onChange={(e) => set("children", Number(e.target.value))} {...aria("children")} data-testid="reservation-children-select">
                  {[0, 1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </Field>
              <Field id="res-roomId" label="Type de chambre *" error={errors.roomId} className="sm:col-span-2">
                <select id="res-roomId" className={input("roomId")} value={form.roomId} onChange={(e) => set("roomId", e.target.value)} {...aria("roomId")} data-testid="reservation-room-select">
                  {ROOMS.map((r) => <option key={r.id} value={r.id}>{r.name} — {formatUSD(r.price)} / nuit (exemple) · {r.capacity}</option>)}
                </select>
              </Field>
              <Field id="res-requests" label="Demandes particulières" error={errors.requests} className="sm:col-span-2">
                <textarea id="res-requests" rows={4} maxLength={500} className={`${input("requests")} resize-none`} value={form.requests} onChange={(e) => set("requests", e.target.value)} placeholder="Arrivée tardive, lit bébé, allergie…" {...aria("requests")} data-testid="reservation-requests-input" />
              </Field>
              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                <button type="submit" className="btn-night justify-center" data-testid="reservation-submit-button">
                  Vérifier ma demande
                </button>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-[#4E5D6E] sm:max-w-xs">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" /> Les champs marqués * sont obligatoires. Aucune donnée n'est envoyée ni stockée.
                </p>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <aside className="sticky top-32 overflow-hidden bg-night text-ivory" data-testid="reservation-summary" aria-live="polite">
              <div className="relative h-52 overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.img key={room.id} src={room.image} alt={room.name} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-night to-transparent" />
                <p className="absolute bottom-4 left-6 font-serif text-2xl" data-testid="summary-room-name">{room.name}</p>
              </div>
              <dl className="space-y-4 p-6 text-sm sm:p-8">
                <div className="flex justify-between"><dt className="text-[#B8C4D2]">Tarif indicatif / nuit</dt><dd>{formatUSD(room.price)}</dd></div>
                <div className="flex justify-between"><dt className="flex items-center gap-2 text-[#B8C4D2]"><CalendarDays className="h-4 w-4 text-gold" />Nuits</dt><dd data-testid="summary-nights">{nights}</dd></div>
                <div className="flex justify-between"><dt className="text-[#B8C4D2]">Voyageurs</dt><dd>{form.adults} adulte(s), {form.children} enfant(s)</dd></div>
                <div className="flex items-end justify-between border-t border-gold/20 pt-5">
                  <dt className="text-[#B8C4D2]">Total estimé</dt>
                  <dd className="font-serif text-4xl text-gold" data-testid="summary-total">{formatUSD(total)}</dd>
                </div>
                <p className="text-xs leading-relaxed text-[#B8C4D2]">Simulation fictive à titre d'exemple, hors taxes et frais éventuels. Ne constitue ni une offre ni une confirmation.</p>
              </dl>
              <AnimatePresence>
                {submitted && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="border-t border-gold/20 px-6 pb-8 pt-6 sm:px-8" data-testid="reservation-ready-panel">
                    <p className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-gold" />
                      Votre demande est complète. Elle n'est pas confirmée : envoyez-la par WhatsApp pour la transmettre.
                    </p>
                    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-5 w-full justify-center" data-testid="reservation-whatsapp-button">
                      <MessageCircle className="h-4 w-4" /> Envoyer la demande via WhatsApp
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
