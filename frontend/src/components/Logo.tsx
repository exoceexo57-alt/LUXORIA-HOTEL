type Props = { className?: string; light?: boolean };

export const LogoMark = ({ className = "h-9 w-9" }: { className?: string }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path d="M7 37V17C7 9.8 12.8 4 20 4s13 5.8 13 13v20" stroke="#C5A46D" strokeWidth="1.4" />
    <path d="M16.5 14v15.5H25" stroke="#C5A46D" strokeWidth="1.6" strokeLinecap="square" />
    <path d="M20 8.2l1.3 1.3L20 10.8l-1.3-1.3z" fill="#C5A46D" />
    <path d="M4 37h32" stroke="#C5A46D" strokeWidth="1.4" />
  </svg>
);

export const Logo = ({ className = "", light = true }: Props) => (
  <span className={`flex items-center gap-3 ${className}`}>
    <LogoMark />
    <span className="flex flex-col leading-none">
      <span className={`font-serif text-lg tracking-[0.28em] ${light ? "text-ivory" : "text-night"}`}>LUXORIA</span>
      <span className="mt-1 text-[10px] font-medium tracking-[0.5em] text-gold">HOTEL</span>
    </span>
  </span>
);
