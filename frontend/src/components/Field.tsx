import type { ReactNode } from "react";

type Props = { id: string; label: string; error?: string; children: ReactNode; className?: string };

export const Field = ({ id, label, error, children, className = "" }: Props) => (
  <div className={className}>
    <label htmlFor={id} className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4E5D6E]">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-[#A3341F]" data-testid={`${id}-error`}>
        {error}
      </p>
    )}
  </div>
);
