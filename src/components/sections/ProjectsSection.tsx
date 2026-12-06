import { useState } from 'react';
import { ArrowUpRight, FolderKanban } from 'lucide-react';
import type { ProjectItem, ProjectLifecycleGroup } from '@/types';
import { PROJECTS } from '@/data/projects';
import { getMembersByIds } from '@/data/team';
import { RevealSection } from '@/components/animations/RevealSection';
import { TiltCard3D } from '@/components/animations/TiltCard3D';
import { ProjectCover } from '@/components/common/ProjectCover';
import { getAccentStyles } from '@/lib/accent';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const LIFECYCLE_TABS: { id: ProjectLifecycleGroup; label: string }[] = [
  { id: 'currently-working', label: 'Currently Working' },
  { id: 'completed', label: 'Completed Projects' },
  { id: 'research-future', label: 'Research & Future Concepts' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeGroup, setActiveGroup] =
    useState<ProjectLifecycleGroup>('currently-working');

  const filteredProjects = PROJECTS.filter(
    (p) => p.lifecycleGroup === activeGroup,
  );

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-slate-900/80"
    >
      <div className="mx-auto max-w-7xl">
        <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-cyan-400">
              05 // Our Innovation Lab
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Projects &amp; Engineering Initiatives
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Active engineering builds across Medical Hardware, Agentic AI &amp; AGI,
              and Software Engineering.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by lifecycle stage"
            className="flex flex-wrap gap-2"
          >
            {LIFECYCLE_TABS.map((tab) => {
              const count = PROJECTS.filter(
                (p) => p.lifecycleGroup === tab.id,
              ).length;
              const isSelected = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-violet-600/85 to-cyan-500/85 text-white shadow-sm'
                      : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </RevealSection>

        {filteredProjects.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, index) => {
              const styles = getAccentStyles(project.accent);
              const members = getMembersByIds(project.memberIds);

              return (
                <RevealSection key={project.id} delay={index * 0.08}>
                  <TiltCard3D
                    className={`group flex h-full flex-col rounded-2xl glass-panel glass-panel-hover ${styles.borderHover} p-5`}
                  >
                    <ProjectCover
                      title={project.title}
                      category={project.category}
                      coverImage={project.coverImage}
                      accent={project.accent}
                      className="h-48"
                    />

                    <div className="mt-5 flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
                            {project.code}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-0.5 font-mono-tech text-[10px] text-slate-300">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
                            />
                            {project.status}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                          {project.teamName}
                        </p>
                        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                        <span className="font-mono-tech text-[11px] text-slate-400">
                          {members.length} Members
                        </span>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold ${styles.text} hover:border-cyan-400/50 transition-colors cursor-pointer`}
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </TiltCard3D>
                </RevealSection>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl glass-panel border border-slate-800/80 p-12 text-center">
            <FolderKanban className="mx-auto h-10 w-10 text-slate-500" />
            <h3 className="mt-4 font-display text-lg font-semibold text-white">
              {activeGroup === 'completed'
                ? 'No Completed Projects Listed Yet'
                : 'Research Concepts Expanding Soon'}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
              {activeGroup === 'completed'
                ? 'Our active engineering initiatives are currently in development and production readiness stages. Projects appear here once formally completed.'
                : 'Exploratory concepts from our research divisions will be published here as they mature.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
