import type {
  HackathonAchievement,
  ParticipatedHackathon,
  UpcomingHackathon,
} from '@/types';

/**
 * Central Hackathons & Innovation Challenges registry.
 *
 * NOTE ON DEADLINES:
 * Store partial dates (without a confirmed year/time) in `deadlineText`.
 * Only set `verifiedDeadlineIso` when the exact year, date, and timezone are confirmed
 * so inaccurate countdowns are never displayed.
 */
export const REGISTERED_HACKATHONS: UpcomingHackathon[] = [
  {
    id: 'galaxium-nexus-v3',
    name: 'Galaxium Nexus',
    eventTitle:
      'Galaxium Nexus V3 – The Global AI & Autonomous Systems Venture SaaS Championship',
    deadlineText: '28 February',
    verifiedDeadlineIso: null,
    associatedTeam: 'AI Tutor X – Agentic AI Team',
    description:
      'Global AI & Autonomous Systems Venture SaaS Championship focused on next-generation intelligent and autonomous software ventures.',
    registrationUrl:
      'https://unstop.com/hackathons/galuxium-nexus-v3-the-global-ai-autonomous-systems-venture-saas-championship-galuxium-1800395',
    registrationStatus: 'Registered',
  },
  {
    id: 'agentra-2k26',
    name: 'Agentra 2K26',
    eventTitle: 'Agentra 2K26',
    deadlineText: '12 February',
    verifiedDeadlineIso: null,
    associatedTeam: 'AI Tutor X – Agentic AI Team',
    description:
      'Agentic AI innovation challenge spotlighting autonomous workflows, reasoning systems, and real-world AI applications.',
    registrationUrl: 'https://agentra-2k26.devpost.com/',
    registrationStatus: 'Registered',
  },
];

/**
 * Add previously participated hackathons here once verified participation details are available.
 */
export const PARTICIPATED_HACKATHONS: ParticipatedHackathon[] = [];

/**
 * Add verified hackathon achievements and awards here.
 */
export const HACKATHON_ACHIEVEMENTS: HackathonAchievement[] = [];
