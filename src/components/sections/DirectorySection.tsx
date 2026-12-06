import { useState } from 'react';
import type { TeamMember } from '@/types';
import { TEAM_DIVISIONS, TEAM_MEMBER_LIST } from '@/data/team';
import { RevealSection } from '@/components/animations/RevealSection';
import { MemberCard } from '@/components/teams/MemberCard';

interface DirectorySectionProps {
  onSelectMember: (member: TeamMember) => void;
}

export function DirectorySection({ onSelectMember }: DirectorySectionProps) {
  const [selectedTeamId, setSelectedTeamId] = useState<string>('all');

  const filteredMembers =
    selectedTeamId === 'all'
      ? TEAM_MEMBER_LIST
      : TEAM_MEMBER_LIST.filter((m) => m.teamIds.includes(selectedTeamId));

  return (
    <section
      id="directory"
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-slate-900/80 bg-[#060913]/60"
    >
      <div className="mx-auto max-w-7xl">
        <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-cyan-400">
              04 // Our People
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Company Team Directory
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Unified directory of engineers and researchers across Technew Dynamics.
              Members collaborating across multiple divisions share one central profile.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter team directory by division"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedTeamId === 'all'}
              onClick={() => setSelectedTeamId('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                selectedTeamId === 'all'
                  ? 'bg-gradient-to-r from-violet-600/80 to-cyan-500/80 text-white shadow-sm'
                  : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              All ({TEAM_MEMBER_LIST.length})
            </button>
            {TEAM_DIVISIONS.map((team) => (
              <button
                key={team.id}
                type="button"
                role="tab"
                aria-selected={selectedTeamId === team.id}
                onClick={() => setSelectedTeamId(team.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                  selectedTeamId === team.id
                    ? 'bg-gradient-to-r from-violet-600/80 to-cyan-500/80 text-white shadow-sm'
                    : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {team.shortName}
              </button>
            ))}
          </div>
        </RevealSection>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredMembers.map((member) => {
            const primaryTeam = TEAM_DIVISIONS.find((t) =>
              member.teamIds.includes(t.id),
            );
            return (
              <MemberCard
                key={member.id}
                member={member}
                accent={primaryTeam?.accent ?? 'violet'}
                showTeamBadges
                onSelect={onSelectMember}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
