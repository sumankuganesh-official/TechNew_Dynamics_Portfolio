import { useEffect, useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Trophy,
  Users,
} from 'lucide-react';
import {
  HACKATHON_ACHIEVEMENTS,
  PARTICIPATED_HACKATHONS,
  UPCOMING_HACKATHONS,
} from '@/data/hackathons';
import { RevealSection } from '@/components/animations/RevealSection';
import { TiltCard3D } from '@/components/animations/TiltCard3D';

type HackathonTab =
  | 'upcoming'
  | 'registered'
  | 'participated'
  | 'achievements';

function VerifiedCountdown({ isoDate }: { isoDate: string }) {
  const [remaining, setRemaining] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const diff = new Date(isoDate).getTime() - Date.now();
      if (Number.isNaN(diff) || diff <= 0) {
        setRemaining('Deadline reached');
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      setRemaining(`${days}d ${hours}h ${mins}m remaining`);
    };

    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [isoDate]);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-cyan-300">
      <Clock className="h-3.5 w-3.5" />
      {remaining}
    </span>
  );
}

export function HackathonsSection() {
  const [activeTab, setActiveTab] = useState<HackathonTab>('upcoming');

  const registeredHackathons = UPCOMING_HACKATHONS.filter(
    (h) => h.registrationStatus === 'Registered',
  );

  const tabs: { id: HackathonTab; label: string; count: number }[] = [
    {
      id: 'upcoming',
      label: 'Upcoming Hackathons',
      count: UPCOMING_HACKATHONS.length,
    },
    {
      id: 'registered',
      label: 'Registered Hackathons',
      count: registeredHackathons.length,
    },
    {
      id: 'participated',
      label: 'Participated Hackathons',
      count: PARTICIPATED_HACKATHONS.length,
    },
    {
      id: 'achievements',
      label: 'Hackathon Achievements',
      count: HACKATHON_ACHIEVEMENTS.length,
    },
  ];

  return (
    <section
      id="hackathons"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-slate-900/80 bg-[#060913]/60"
    >
      <div className="mx-auto max-w-7xl">
        <RevealSection className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.26em] text-violet-400">
            06 // Hackathons &amp; Innovation Challenges
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Global Innovation Arena
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Tracking upcoming global AI &amp; autonomous systems competitions, active
            team registrations, and verified participation records.
          </p>
        </RevealSection>

        <div
          role="tablist"
          aria-label="Hackathon categories"
          className="mt-10 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-violet-600/85 to-cyan-500/85 text-white shadow-sm'
                    : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          {(activeTab === 'upcoming' || activeTab === 'registered') && (
            <>
              {(activeTab === 'upcoming'
                ? UPCOMING_HACKATHONS
                : registeredHackathons
              ).length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {(activeTab === 'upcoming'
                    ? UPCOMING_HACKATHONS
                    : registeredHackathons
                  ).map((hackathon, idx) => (
                    <RevealSection key={hackathon.id} delay={idx * 0.08}>
                      <TiltCard3D className="flex h-full flex-col justify-between rounded-2xl glass-panel glass-panel-hover p-6 sm:p-7">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/35 bg-violet-500/15 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-wider text-violet-300">
                              {hackathon.registrationStatus}
                            </span>

                            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-amber-300">
                              <Calendar className="h-3.5 w-3.5" />
                              Deadline: {hackathon.deadlineText}
                            </span>
                          </div>

                          <h3 className="mt-4 font-display text-2xl font-bold text-white">
                            {hackathon.name}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-cyan-300/90">
                            {hackathon.eventTitle}
                          </p>

                          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                            {hackathon.description}
                          </p>
                        </div>

                        <div className="mt-6 space-y-4 border-t border-slate-800/80 pt-5">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-2 text-xs text-slate-300">
                              <Users className="h-4 w-4 text-violet-400" />
                              <span>{hackathon.associatedTeam}</span>
                            </div>

                            {hackathon.verifiedDeadlineIso ? (
                              <VerifiedCountdown
                                isoDate={hackathon.verifiedDeadlineIso}
                              />
                            ) : (
                              <span className="font-mono-tech text-[11px] text-slate-500">
                                Exact deadline year/time to be confirmed
                              </span>
                            )}
                          </div>

                          <a
                            href={hackathon.registrationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:brightness-110"
                          >
                            <span>Register / View Event</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </TiltCard3D>
                    </RevealSection>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl glass-panel border border-slate-800/80 p-12 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-slate-500" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    No Confirmed Registrations Listed Yet
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                    Upcoming target hackathons are listed under Upcoming Hackathons.
                    Confirmed registrations will appear here once updated.
                  </p>
                </div>
              )}
            </>
          )}

          {activeTab === 'participated' && (
            <>
              {PARTICIPATED_HACKATHONS.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {PARTICIPATED_HACKATHONS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl glass-panel border border-slate-800/80 p-6"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{item.organiser}</span>
                        <span>{item.date}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300">
                        Project: {item.projectSubmitted} • Team:{' '}
                        {item.participatingTeam}
                      </p>
                      <p className="mt-2 text-xs font-medium text-cyan-300">
                        Result: {item.achievement}
                      </p>
                      {item.eventWebsite && (
                        <a
                          href={item.eventWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs text-violet-300 hover:underline"
                        >
                          <span>Event Website</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl glass-panel border border-slate-800/80 p-12 text-center">
                  <Trophy className="mx-auto h-10 w-10 text-slate-500" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    Participated Hackathons Coming Soon
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                    Verified records of completed hackathons, submitted builds, and
                    outcomes will be published here as teams participate.
                  </p>
                </div>
              )}
            </>
          )}

          {activeTab === 'achievements' && (
            <>
              {HACKATHON_ACHIEVEMENTS.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {HACKATHON_ACHIEVEMENTS.map((ach) => (
                    <div
                      key={ach.id}
                      className="rounded-2xl glass-panel border border-slate-800/80 p-6"
                    >
                      <h3 className="font-display text-lg font-bold text-white">
                        {ach.title}
                      </h3>
                      <p className="mt-1 text-xs text-cyan-300">
                        {ach.eventName} • {ach.teamName}
                      </p>
                      <p className="mt-3 text-sm text-slate-300">
                        {ach.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl glass-panel border border-slate-800/80 p-12 text-center">
                  <Award className="mx-auto h-10 w-10 text-slate-500" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    Hackathon Achievements Will Be Recorded Here
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                    Verified awards, finalist placements, and recognitions from
                    upcoming competitions will be showcased here.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
