interface LogoProps {
  showSubtitle?: boolean;
}

export function Logo({ showSubtitle = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#0F172A" />
        <path
          d="M26 17V37C26 42.5 22.5 46 17 46C14.8 46 13 45.4 11.5 44.3"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M44 17V37C44 42.5 40.5 46 35 46C32.8 46 31 45.4 29.5 44.3"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <circle cx="48.5" cy="18.5" r="3.2" fill="#14B8A6" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-tight text-slate-900">
          Jonathan Jaimes
        </span>
        {showSubtitle && (
          <span className="mt-1 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
            Frontend &amp; Mobile
          </span>
        )}
      </span>
    </span>
  );
}
