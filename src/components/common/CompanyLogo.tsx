import { useState } from 'react';
import { COMPANY_CONFIG } from '@/data/company';

interface CompanyLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function CompanyLogo({
  showWordmark = true,
  size = 'md',
}: CompanyLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const boxSizes = {
    sm: 'h-10 w-10 sm:h-11 sm:w-11 text-xs',
    md: 'h-12 w-12 text-sm',
    lg: 'h-16 w-16 text-lg',
  };

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <div
        className={`relative shrink-0 flex items-center justify-center rounded-xl border border-cyan-400/40 bg-[#050814] shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)] overflow-hidden ${boxSizes[size]}`}
      >
        {!imgFailed ? (
          <img
            src={COMPANY_CONFIG.logoPath}
            alt={`${COMPANY_CONFIG.name} logo`}
            className="h-full w-full object-contain"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="font-display font-bold tracking-wider bg-gradient-to-br from-white via-cyan-200 to-violet-300 bg-clip-text text-transparent">
            {COMPANY_CONFIG.monogram}
          </span>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10"
        />
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm sm:text-base font-bold tracking-[0.12em] uppercase text-white whitespace-nowrap">
            {COMPANY_CONFIG.name}
          </span>
          <span className="mt-1 font-mono-tech text-[7.5px] sm:text-[9.5px] tracking-[0.14em] sm:tracking-[0.2em] text-cyan-300/80 uppercase whitespace-nowrap">
            {COMPANY_CONFIG.tagline}
          </span>
        </div>
      )}
    </div>
  );
}
