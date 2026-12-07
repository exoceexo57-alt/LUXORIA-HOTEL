import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { SITE } from "../data/site";
import { EMAIL_RE } from "../lib/booking";
import { Field } from "../components/Field";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

type Msg = { name: string; email: string; subject: string; message: string };
const EMPTY: Msg = { name: "", email: "", subject: "", message: "" };

const INFO = [
  { icon: MapPin, label: "Adresse", value: SITE.address },
  { icon: Phone, label: "Téléphone", value: SITE.phone },
  { icon: Mail, label: "E-mail", value: SITE.email },
  { icon: Clock, label: "Horaires", value: SITE.hours },
];

export const ContactSection = () => {
  const [form, setForm] = useState<Msg>(EMPTY);
  const [errors, setErrors] = useState<Partial<Msg>>({});

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Partial<Msg> = {};
    if (form.name.trim().length < 2) errs.name = "Veuillez indiquer votre nom.";
    if (!EMAIL_RE.test(form.email.trim())) errs.email = "Adresse e-mail invalide.";
    if (form.subject.trim().length < 3) errs.subject = "Précisez l'objet de votre message.";
    if (form.message.trim().length < 10) errs.message = "Votre message doit contenir au moins 10 caractères.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    toast.success("Message validé (démonstration)", { description: "Aucun envoi réel : ce formulaire fonctionne uniquement côté interface.", descriptionClassName: "!text-[#D6DEE7]" });
    setForm(EMPTY);
  };

  const bind = (k: keyof Msg) => ({
    id: `contact-${k}`,
    value: form[k],
    onChange: (e: { target: { value: string } }) => {
      setForm((f) => ({ ...f, [k]: e.target.value }));
      if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
    },
    className: `input-lux ${errors[k] ? "border-[#A3341F]" : ""}`,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
    "data-testid": `contact-${k}-input`,
  });

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`;

  return (
    <section className="bg-ivory py-24 sm:py-32" id="contact" data-testid="contact-section">
      <div className="container-lux">
        <SectionHeading index="06" eyebrow="Contact" title={<>Parlons de votre <em className="text-gold-dark">venue</em>.</>} text="Coordonnées de démonstration : l'établissement est fictif. Le formulaire est validé côté interface, sans envoi réel." />
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="space-y-px lg:col-span-5">
            {INFO.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-5 border-b border-night/10 py-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold-dark"><Icon className="h-4 w-4" /></span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4E5D6E]">{label} (exemple)</p>
                  <p className="mt-1 font-serif text-lg text-night" data-testid={`contact-info-${label.toLowerCase()}`}>{value}</p>
                </div>
              </div>
            ))}
            <div className="relative mt-8 aspect-[4/3] overflow-hidden border border-night/10" data-testid="contact-map">
              <iframe title="Carte de localisation (exemple)" src={mapSrc} className="h-full w-full grayscale-[60%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <span className="absolute bottom-3 right-3 bg-night px-3 py-1 text-[11px] uppercase tracking-wider text-ivory">Emplacement d'exemple</span>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <form noValidate onSubmit={onSubmit} className="grid gap-x-6 gap-y-7 border border-night/10 bg-white p-6 sm:grid-cols-2 sm:p-10" data-testid="contact-form" aria-label="Formulaire de contact">
              <Field id="contact-name" label="Nom complet *" error={errors.name}><input autoComplete="name" {...bind("name")} /></Field>
              <Field id="contact-email" label="Adresse e-mail *" error={errors.email}><input type="email" autoComplete="email" {...bind("email")} /></Field>
              <Field id="contact-subject" label="Objet *" error={errors.subject} className="sm:col-span-2"><input {...bind("subject")} /></Field>
              <Field id="contact-message" label="Message *" error={errors.message} className="sm:col-span-2"><textarea rows={6} {...bind("message")} /></Field>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-night" data-testid="contact-submit-button">Envoyer le message <Send className="h-4 w-4" /></button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
