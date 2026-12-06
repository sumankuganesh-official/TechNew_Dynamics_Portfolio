import { ArrowUpRight, CheckCircle2, Smartphone } from 'lucide-react';
import type { ProjectItem, TeamMember } from '@/types';
import { TEAM_DIVISIONS, getMembersByIds } from '@/data/team';
import { PROJECTS } from '@/data/projects';
import { RevealSection } from '@/components/animations/RevealSection';
import { MemberCard } from '@/components/teams/MemberCard';
import { getAccentStyles } from '@/lib/accent';

interface TeamsSectionProps {
  onSelectMember: (member: TeamMember) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function TeamsSection({
  onSelectMember,
  onSelectProject,
}: TeamsSectionProps) {
  return (
    <section
      id="teams"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-slate-900/80"
    >
      <div className="mx-auto max-w-7xl">
        <RevealSection className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-violet-400">
            03 // Our Technology Divisions
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Focused Engineering Teams.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Each division operates with deep domain focus across medical hardware,
            agentic AI &amp; AGI research, and production software engineering.
          </p>
        </RevealSection>

        <div className="mt-16 space-y-16">
          {TEAM_DIVISIONS.map((division) => {
            const styles = getAccentStyles(division.accent);
            const members = getMembersByIds(division.memberIds);
            const featuredProject = division.featuredProjectId
              ? PROJECTS.find((p) => p.id === division.featuredProjectId) ?? null
              : null;

            return (
              <RevealSection key={division.id}>
                <div className="rounded-3xl glass-panel border border-slate-800/80 p-6 sm:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 border-b border-slate-800/80 pb-8">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider ${styles.badge}`}
                        >
                          {division.code} • {division.domain}
                        </span>
                        {division.projectStatus && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono-tech text-[11px] text-slate-300">
                            <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                            {division.projectStatus}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white">
                        {division.name}
                      </h3>

                      <p className="mt-2 font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                        Primary Work:{' '}
                        <span className="text-slate-200">{division.primaryWork}</span>
                      </p>

                      <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {division.description}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {division.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 rounded-xl border border-slate-800/70 bg-slate-950/50 px-3.5 py-2.5 text-xs text-slate-300"
                          >
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 mt-0.5 ${styles.text}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {featuredProject && (
                      <div className="shrink-0 flex flex-col items-start lg:items-end gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectProject(featuredProject)}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-5 py-3 text-xs font-semibold text-white hover:border-cyan-400/50 hover:bg-slate-900 transition-all cursor-pointer"
                        >
                          <span>Inspect {featuredProject.title}</span>
                          <ArrowUpRight className="h-4 w-4 text-cyan-400" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* FOodY special app screenshot placeholder preview */}
                  {division.id === 'foody-software' && (
                    <div className="mt-8 rounded-2xl border border-amber-500/20 bg-slate-950/60 p-5 sm:p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-amber-400">
                            FOodY Product Showcase • App Screens
                          </p>
                          <p className="mt-1 text-sm text-slate-300">
                            Dedicated student ordering, outlet management, and admin
                            control interfaces — screenshots uploading soon.
                          </p>
                        </div>
                        <div className="grid grid-cols-3 gap-3 shrink-0">
                          {['Student App', 'Outlet Portal', 'Admin Console'].map(
                            (screen) => (
                              <div
                                key={screen}
                                className="flex h-20 w-24 sm:w-28 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/60 p-2 text-center"
                              >
                                <Smartphone className="h-4 w-4 text-amber-400/80" />
                                <span className="mt-1.5 font-mono-tech text-[10px] text-slate-400">
                                  {screen}
                                </span>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Team Members Grid */}
                  <div className="mt-8">
                    <p className="mb-4 font-mono-tech text-xs uppercase tracking-[0.2em] text-slate-400">
                      Team Members ({members.length})
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {members.map((member) => (
                        <MemberCard
                          key={`${division.id}-${member.id}`}
                          member={member}
                          accent={division.accent}
                          onSelect={onSelectMember}
                        />
                      ))}
                    </div>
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
