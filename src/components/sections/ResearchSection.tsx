import {
  Bot,
  BrainCircuit,
  Compass,
  Cpu,
  HeartPulse,
  Layers,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { RESEARCH_DIRECTIONS } from '@/data/research';
import { RevealSection } from '@/components/animations/RevealSection';
import { TiltCard3D } from '@/components/animations/TiltCard3D';
import { getAccentStyles } from '@/lib/accent';

const RESEARCH_ICONS = {
  brain: BrainCircuit,
  bot: Bot,
  sparkles: Sparkles,
  'heart-pulse': HeartPulse,
  wifi: Wifi,
  layers: Layers,
  compass: Compass,
  cpu: Cpu,
};

export function ResearchSection() {
  return (
    <section
      id="research"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-slate-900/80"
    >
      <div className="mx-auto max-w-7xl">
        <RevealSection className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-cyan-400">
            07 // Future Technology &amp; Research
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Beyond Today&apos;s Technology.
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Our long-term research interests and future engineering directions across
            intelligent systems, autonomous architectures, and next-generation hardware.
          </p>
        </RevealSection>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {RESEARCH_DIRECTIONS.map((item, idx) => {
            const Icon = RESEARCH_ICONS[item.iconName];
            const styles = getAccentStyles(item.accent);

            return (
              <RevealSection key={item.id} delay={idx * 0.05}>
                <TiltCard3D
                  maxTilt={5}
                  className={`h-full rounded-2xl glass-panel glass-panel-hover ${styles.borderHover} p-6`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-slate-400">
                      {item.category}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/60 bg-slate-900/80">
                      <Icon className={`h-5 w-5 ${styles.text}`} />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {item.summary}
                  </p>
                  <p className="mt-4 font-mono-tech text-[10px] uppercase tracking-wider text-slate-500">
                    Research Direction
                  </p>
                </TiltCard3D>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
