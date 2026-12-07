import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = { eyebrow: string; title: ReactNode; text?: string; dark?: boolean; index?: string; id?: string };

export const SectionHeading = ({ eyebrow, title, text, dark = false, index, id }: Props) => (
  <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
    <div className="lg:col-span-7">
      <p className="eyebrow flex items-center gap-4">
        {index && <span className="font-serif text-sm italic tracking-normal">{index}</span>}
        <span className="h-px w-10 bg-gold/60" />
        {eyebrow}
      </p>
      <h2 id={id} className={`mt-5 font-serif text-3xl leading-[1.08] sm:text-4xl lg:text-5xl ${dark ? "text-ivory" : "text-night"}`}>
        {title}
      </h2>
    </div>
    {text && (
      <p className={`max-w-md text-sm leading-relaxed sm:text-base lg:col-span-5 lg:justify-self-end ${dark ? "text-[#B8C4D2]" : "text-[#4E5D6E]"}`}>
        {text}
      </p>
    )}
  </Reveal>
);
