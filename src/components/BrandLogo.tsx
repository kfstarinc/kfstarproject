import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function BrandLogo({ variant = "light", compact = false }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link href="/" className="group inline-flex items-center gap-3 focus:outline-none">
      {/* Architectural Skyline Emblem inspired by K&F STAR INC brand card */}
      <div
        className={`relative flex h-11 w-14 shrink-0 items-center justify-center rounded-lg border px-1.5 py-1 transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? "border-[#FACC15]/40 bg-[#1E327C] shadow-md"
            : "border-[#FACC15]/50 bg-[#152459] shadow-sm"
        }`}
      >
        <svg
          viewBox="0 0 88 52"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Curved skyline arc */}
          <path
            d="M4 46C24 37 56 36 84 44"
            stroke="#38BDF8"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M8 48C28 40 58 39 80 46"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Left mid-rise buildings */}
          <rect x="11" y="27" width="8" height="14" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.1" />
          <rect x="20" y="20" width="10" height="20" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.1" />
          {/* Center tall tower */}
          <polygon points="34,7 48,4 48,38 34,39" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.3" />
          <polygon points="48,4 54,10 54,39 48,38" fill="#1E327C" stroke="#FFFFFF" strokeWidth="1.1" />
          {/* Right buildings */}
          <rect x="57" y="19" width="10" height="21" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.1" />
          <rect x="69" y="26" width="8" height="15" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.1" />
          {/* Window lines */}
          <line x1="37" y1="13" x2="45" y2="12" stroke="#FACC15" strokeWidth="1.4" />
          <line x1="37" y1="19" x2="45" y2="18" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="37" y1="25" x2="45" y2="24" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="22" y1="25" x2="28" y2="25" stroke="#FFFFFF" strokeWidth="1.1" />
          <line x1="22" y1="30" x2="28" y2="30" stroke="#FFFFFF" strokeWidth="1.1" />
          <line x1="59" y1="24" x2="65" y2="24" stroke="#FFFFFF" strokeWidth="1.1" />
          <line x1="59" y1="29" x2="65" y2="29" stroke="#FFFFFF" strokeWidth="1.1" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span
            className={`font-serif-brand text-xl font-extrabold tracking-wide sm:text-2xl ${
              isLight ? "text-[#1E327C]" : "text-white"
            }`}
          >
            K&amp;F STAR INC
          </span>
        </div>
        {!compact && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span
              className={`text-[10px] font-bold tracking-[0.14em] uppercase ${
                isLight ? "text-slate-600" : "text-slate-200"
              }`}
            >
              Real Estate / Construction
            </span>
            <span className="rounded bg-[#FACC15] px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-[#0F172A] uppercase">
              BUY, SELL &amp; INVEST
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
