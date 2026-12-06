import type { AccentTheme } from '@/types';

interface AccentStyleSet {
  badge: string;
  borderHover: string;
  glow: string;
  text: string;
  dot: string;
  ring: string;
  gradientTop: string;
}

const ACCENT_MAP: Record<AccentTheme, AccentStyleSet> = {
  violet: {
    badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    borderHover: 'hover:border-violet-500/45',
    glow: 'from-violet-500/20 via-violet-500/5 to-transparent',
    text: 'text-violet-400',
    dot: 'bg-violet-400',
    ring: 'ring-violet-500/30',
    gradientTop: 'from-violet-500/60 via-violet-400/20 to-transparent',
  },
  cyan: {
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    borderHover: 'hover:border-cyan-500/45',
    glow: 'from-cyan-500/20 via-cyan-500/5 to-transparent',
    text: 'text-cyan-400',
    dot: 'bg-cyan-400',
    ring: 'ring-cyan-500/30',
    gradientTop: 'from-cyan-500/60 via-cyan-400/20 to-transparent',
  },
  gold: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    borderHover: 'hover:border-amber-500/45',
    glow: 'from-amber-500/20 via-amber-500/5 to-transparent',
    text: 'text-amber-400',
    dot: 'bg-amber-400',
    ring: 'ring-amber-500/30',
    gradientTop: 'from-amber-500/60 via-amber-400/20 to-transparent',
  },
};

export function getAccentStyles(accent: AccentTheme): AccentStyleSet {
  return ACCENT_MAP[accent];
}
