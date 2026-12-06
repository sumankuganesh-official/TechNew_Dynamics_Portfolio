import { BrainCircuit, Code2, Cpu } from 'lucide-react';
import { COMPANY_CONFIG } from '@/data/company';
import { RevealSection } from '@/components/animations/RevealSection';
import { TiltCard3D } from '@/components/animations/TiltCard3D';
import { getAccentStyles } from '@/lib/accent';

const CAPABILITY_ICONS = {
  cpu: Cpu,
  brain: BrainCircuit,
  code: Code2,
};

export function AboutSection() {
  const { about } = COMPANY_CONFIG;

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-slate-900/80"
    >
      <div className="mx-auto max-w-7xl">
        <RevealSection className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-cyan-400">
            02 // About Technew Dynamics
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            {about.title}
          </h2>
          <div className="mt-6 space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </RevealSection>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {about.capabilities.map((cap, index) => {
            const Icon = CAPABILITY_ICONS[cap.iconName];
            const styles = getAccentStyles(cap.accent);

            return (
              <RevealSection key={cap.id} delay={index * 0.08}>
                <TiltCard3D className="h-full rounded-2xl glass-panel glass-panel-hover p-7">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider ${styles.badge}`}
                    >
                      {cap.subtitle}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/60 bg-slate-900/80">
                      <Icon className={`h-5 w-5 ${styles.text}`} />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {cap.description}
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
