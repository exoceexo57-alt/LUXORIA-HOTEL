import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, Maximize2, Check, ArrowUpRight } from "lucide-react";
import { ROOMS, formatUSD, type Room } from "../data/site";
import { EASE } from "../lib/motion";
import { SectionHeading } from "../components/SectionHeading";

const RoomCard = ({ room, index, hasForm }: { room: Room; index: number; hasForm: boolean }) => {
  const { pathname } = useLocation();
  const target = `${hasForm ? pathname : "/chambres"}?chambre=${room.id}#reservation`;
  return (
    <motion.article
      className={`group ${index % 2 === 1 ? "md:mt-24" : ""}`}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, ease: EASE }}
      data-testid={`room-card-${room.id}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-night-light sm:aspect-[5/4] lg:aspect-[4/3.6]">
        <img
          src={room.image}
          alt={room.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent" />
        <span className="absolute left-5 top-5 font-serif text-sm italic text-ivory">0{index + 1}</span>
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-ivory/80">À partir de</p>
            <p className="font-serif text-3xl text-ivory" data-testid={`room-price-${room.id}`}>
              {formatUSD(room.price)}<span className="font-sans text-sm text-ivory/80"> / nuit</span>
            </p>
          </div>
          <span className="rounded-full border border-gold/60 bg-night/60 px-3 py-1 text-[11px] uppercase tracking-wider text-gold backdrop-blur">Tarif exemple</span>
        </div>
      </div>
      <div className="pt-7">
        <p className="eyebrow">{room.tagline}</p>
        <h3 className="mt-3 font-serif text-3xl text-ivory">{room.name}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B8C4D2]">{room.description}</p>
        <div className="mt-5 flex flex-wrap gap-5 text-sm text-ivory/85">
          <span className="flex items-center gap-2"><Users className="h-4 w-4 text-gold" />{room.capacity}</span>
          <span className="flex items-center gap-2"><Maximize2 className="h-4 w-4 text-gold" />{room.surface}</span>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-gold/15 pt-5 text-sm text-[#B8C4D2]">
          {room.amenities.map((a) => (
            <li key={a} className="flex items-center gap-2"><Check className="h-3.5 w-3.5 shrink-0 text-gold" />{a}</li>
          ))}
        </ul>
        <Link to={target} className="btn-gold mt-7" data-testid={`room-reserve-button-${room.id}`}>
          Réserver <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
        </Link>
      </div>
    </motion.article>
  );
};

export const RoomsSection = ({ hasForm = false }: { hasForm?: boolean }) => (
  <section className="relative bg-night py-24 sm:py-32" id="chambres" data-testid="rooms-section">
    <div className="container-lux">
      <SectionHeading
        dark
        index="02"
        eyebrow="Chambres & suites"
        title={<>Quatre façons de <em className="text-gold">vivre</em> Luxoria.</>}
        text="Tarifs fictifs donnés à titre d'exemple, par nuit, hors taxes. Ils servent uniquement à illustrer le simulateur de réservation."
      />
      <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2 lg:mt-24 lg:gap-x-20">
        {ROOMS.map((r, i) => (
          <RoomCard key={r.id} room={r} index={i} hasForm={hasForm} />
        ))}
      </div>
    </div>
  </section>
);
