import { CheckCircle2 } from 'lucide-react';
import { ROADMAP_MILESTONES } from '@/data/roadmap';
import { RevealSection } from '@/components/animations/RevealSection';
import { getAccentStyles } from '@/lib/accent';

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-slate-900/80 bg-[#060913]/60"
    >
      <div className="mx-auto max-w-6xl">
        <RevealSection className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-violet-400">
            08 // Company Roadmap
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Engineering Trajectory
          </h2>
          <p className="mt-4 text-base text-slate-300">
            A structured progression from active product engineering to long-horizon
            research and autonomous technology goals.
          </p>
        </RevealSection>

        <div className="relative mt-14 space-y-8 before:absolute before:left-4 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-violet-500/40 before:to-transparent">
          {ROADMAP_MILESTONES.map((milestone, idx) => {
            const styles = getAccentStyles(milestone.accent);

            return (
              <RevealSection key={milestone.id} delay={idx * 0.08}>
                <div className="relative pl-12 sm:pl-16">
                  <span
                    aria-hidden="true"
                    className={`absolute left-2.5 sm:left-4.5 top-6 h-3.5 w-3.5 rounded-full border-2 border-[#05070e] ${styles.dot} shadow-[0_0_16px_rgba(139,92,246,0.7)]`}
                  />

                  <div className="rounded-2xl glass-panel border border-slate-800/80 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-slate-400">
                        {milestone.phase}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-0.5 font-mono-tech text-[11px] uppercase tracking-wider ${styles.badge}`}
                      >
                        {milestone.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-white">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {milestone.summary}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
                      {milestone.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-xl border border-slate-800/70 bg-slate-950/60 p-3.5 text-xs text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 mt-0.5 ${styles.text}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
