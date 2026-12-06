import { ArrowUpRight } from 'lucide-react';
import { LinkedInIcon } from '@/components/common/SocialIcons';
import type { AccentTheme, TeamMember } from '@/types';
import { TEAM_DIVISIONS } from '@/data/team';
import { MemberAvatar } from '@/components/common/MemberAvatar';
import { TiltCard3D } from '@/components/animations/TiltCard3D';
import { getAccentStyles } from '@/lib/accent';

interface MemberCardProps {
  member: TeamMember;
  accent?: AccentTheme;
  showTeamBadges?: boolean;
  onSelect: (member: TeamMember) => void;
}

export function MemberCard({
  member,
  accent = 'violet',
  showTeamBadges = false,
  onSelect,
}: MemberCardProps) {
  const styles = getAccentStyles(accent);
  const memberTeams = TEAM_DIVISIONS.filter((t) =>
    member.teamIds.includes(t.id),
  );

  return (
    <TiltCard3D
      maxTilt={5}
      className={`group rounded-2xl glass-panel glass-panel-hover ${styles.borderHover} p-5`}
    >
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex items-start gap-4">
          <MemberAvatar
            name={member.name}
            initials={member.initials}
            photo={member.photo}
            accent={accent}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <h4 className="font-display text-base font-semibold text-white truncate">
              {member.name}
            </h4>
            <p className="mt-0.5 text-xs text-slate-400 truncate">
              {member.role ?? 'Role / Designation — Coming Soon'}
            </p>
            <p className="mt-2 text-xs text-slate-400/90 line-clamp-2">
              {member.bio ?? 'Profile details coming soon.'}
            </p>
          </div>
        </div>

        {showTeamBadges && memberTeams.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {memberTeams.map((team) => (
              <span
                key={team.id}
                className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
              >
                {team.shortName}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
          <button
            type="button"
            onClick={() => onSelect(member)}
            className={`inline-flex items-center gap-1.5 text-xs font-medium ${styles.text} hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded cursor-pointer`}
          >
            <span>View Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {member.linkedinUrl ? (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} LinkedIn profile`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span
              title="LinkedIn profile link coming soon"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800/80 bg-slate-950/60 text-slate-600"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </div>
    </TiltCard3D>
  );
}
