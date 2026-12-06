import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import type { ProjectItem, TeamMember } from '@/types';
import { getMembersByIds } from '@/data/team';
import { ProjectCover } from '@/components/common/ProjectCover';
import { MemberAvatar } from '@/components/common/MemberAvatar';
import { getAccentStyles } from '@/lib/accent';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectMember: (member: TeamMember) => void;
}

export function ProjectModal({
  project,
  onClose,
  onSelectMember,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const members = project ? getMembersByIds(project.memberIds) : [];
  const styles = project ? getAccentStyles(project.accent) : null;

  return (
    <AnimatePresence>
      {project && styles && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl glass-panel border border-slate-700/70 p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 rounded-xl border border-slate-700/70 bg-slate-900/90 p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectCover
              title={project.title}
              category={project.category}
              coverImage={project.coverImage}
              accent={project.accent}
              className="h-52 sm:h-60"
            />

            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`rounded-full border px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider ${styles.badge}`}
                >
                  {project.code} • {project.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono-tech text-[11px] text-slate-300">
                  <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                  {project.status}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-mono-tech text-xs text-slate-400">
                Division: {project.teamName}
              </p>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {project.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                  Key Focus &amp; Capabilities
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 mt-0.5 ${styles.text}`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.focusAreas.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1 font-mono-tech text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 border-t border-slate-800/90 pt-5">
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                  Project Team ({members.length})
                </h4>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {members.map((member) => (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectMember(member);
                      }}
                      className="inline-flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2 text-left hover:border-cyan-400/40 transition-colors cursor-pointer"
                    >
                      <MemberAvatar
                        name={member.name}
                        initials={member.initials}
                        photo={member.photo}
                        accent={project.accent}
                        size="sm"
                      />
                      <div>
                        <p className="text-xs font-medium text-white">
                          {member.name}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {member.role ?? 'View profile'}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
