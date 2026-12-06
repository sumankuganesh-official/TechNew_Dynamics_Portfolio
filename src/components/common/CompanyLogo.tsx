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
    sm: 'h-9 w-9 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
  };

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative flex items-center justify-center rounded-xl border border-violet-500/35 bg-gradient-to-br from-slate-900 via-[#0d1326] to-slate-950 shadow-[0_0_24px_-6px_rgba(139,92,246,0.45)] overflow-hidden ${boxSizes[size]}`}
      >
        {!imgFailed ? (
          <img
            src={COMPANY_CONFIG.logoPath}
            alt={`${COMPANY_CONFIG.name} logo`}
            className="h-full w-full object-contain p-1.5"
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
          <span className="font-display text-sm sm:text-base font-semibold tracking-[0.14em] uppercase text-white">
            {COMPANY_CONFIG.name}
          </span>
          <span className="mt-1 hidden sm:block font-mono-tech text-[10px] tracking-[0.22em] text-slate-400 uppercase">
            Innovation • Engineering
          </span>
        </div>
      )}
    </div>
  );
}
