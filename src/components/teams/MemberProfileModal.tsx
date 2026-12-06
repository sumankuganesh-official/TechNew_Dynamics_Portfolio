import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Globe, X } from 'lucide-react';
import { LinkedInIcon } from '@/components/common/SocialIcons';
import type { TeamMember } from '@/types';
import { TEAM_DIVISIONS } from '@/data/team';
import { MemberAvatar } from '@/components/common/MemberAvatar';
import { getAccentStyles } from '@/lib/accent';

interface MemberProfileModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

export function MemberProfileModal({ member, onClose }: MemberProfileModalProps) {
  useEffect(() => {
    if (!member) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [member, onClose]);

  const memberTeams = member
    ? TEAM_DIVISIONS.filter((t) => member.teamIds.includes(t.id))
    : [];

  return (
    <AnimatePresence>
      {member && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl glass-panel border border-slate-700/70 p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close member profile"
              className="absolute right-4 top-4 rounded-xl border border-slate-700/70 bg-slate-900/80 p-2 text-slate-400 hover:text-white hover:border-slate-500 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <MemberAvatar
                name={member.name}
                initials={member.initials}
                photo={member.photo}
                accent={memberTeams[0]?.accent ?? 'violet'}
                size="xl"
              />
              <div>
                <h3
                  id="member-modal-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-cyan-300/90">
                  {member.role ?? 'Role / Designation — Coming Soon'}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {memberTeams.map((team) => {
                    const styles = getAccentStyles(team.accent);
                    return (
                      <span
                        key={team.id}
                        className={`rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider ${styles.badge}`}
                      >
                        {team.shortName}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-5 border-t border-slate-800/90 pt-5">
              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                  Biography
                </h4>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {member.bio ?? 'Profile details coming soon.'}
                </p>
              </div>

              <div>
                <h4 className="font-mono-tech text-xs uppercase tracking-wider text-slate-400">
                  Skills & Expertise
                </h4>
                {member.skills.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">
                    Skills and expertise details will be added soon.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {member.linkedinUrl ? (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-xs font-medium text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs text-slate-500">
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn link coming soon</span>
                  </span>
                )}

                {member.portfolioUrl && (
                  <a
                    href={member.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/15 px-4 py-2 text-xs font-medium text-violet-200 hover:bg-violet-500/25 transition-colors"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Personal Portfolio</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
