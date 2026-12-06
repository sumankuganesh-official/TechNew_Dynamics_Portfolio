import { useState } from 'react';
import { Cpu, BrainCircuit, Layers } from 'lucide-react';
import type { AccentTheme } from '@/types';
import { getAccentStyles } from '@/lib/accent';

interface ProjectCoverProps {
  title: string;
  category: string;
  coverImage: string;
  accent: AccentTheme;
  className?: string;
}

export function ProjectCover({
  title,
  category,
  coverImage,
  accent,
  className = 'h-48',
}: ProjectCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const styles = getAccentStyles(accent);

  const Icon =
    accent === 'cyan'
      ? Cpu
      : accent === 'violet'
        ? BrainCircuit
        : Layers;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-slate-800/80 bg-[#070b16] ${className}`}
    >
      {!imgFailed ? (
        <img
          src={coverImage}
          alt={`${title} cover`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-5 bg-tech-grid">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${styles.glow}`}
          />
          <div className="relative flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider ${styles.badge}`}
            >
              {category}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-900/80">
              <Icon className={`h-4 w-4 ${styles.text}`} />
            </div>
          </div>

          <div className="relative">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-slate-400">
              Technew Dynamics Lab
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-white/95">
              {title}
            </p>
          </div>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070e]/80 via-transparent to-transparent"
      />
    </div>
  );
}
