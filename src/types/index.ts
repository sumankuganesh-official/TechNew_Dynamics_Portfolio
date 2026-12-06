export type AccentTheme = 'violet' | 'cyan' | 'gold';

export interface CapabilityArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accent: AccentTheme;
  iconName: 'cpu' | 'brain' | 'code';
}

export interface ContactLink {
  id: string;
  label: string;
  href: string;
  type: 'email' | 'linkedin' | 'instagram' | 'github' | 'website';
}

export interface CompanyConfig {
  name: string;
  monogram: string;
  logoPath: string;
  tagline: string;
  hero: {
    headline: string;
    supportingText: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    capabilities: CapabilityArea[];
  };
  contact: {
    title: string;
    description: string;
    email: string | null;
    linkedinUrl: string | null;
    instagramUrl: string | null;
    otherLinks: ContactLink[];
  };
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  photo: string;
  role: string | null;
  bio: string | null;
  skills: string[];
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  teamIds: string[];
}

export interface TeamDivision {
  id: string;
  code: string;
  name: string;
  shortName: string;
  domain: string;
  accent: AccentTheme;
  primaryWork: string;
  projectStatus: string | null;
  description: string;
  highlights: string[];
  memberIds: string[];
  featuredProjectId: string | null;
}

export type ProjectLifecycleGroup =
  | 'currently-working'
  | 'completed'
  | 'research-future';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: string;
  teamId: string;
  teamName: string;
  lifecycleGroup: ProjectLifecycleGroup;
  status: string;
  accent: AccentTheme;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  screenshots?: string[];
  features: string[];
  focusAreas: string[];
  memberIds: string[];
}

export interface UpcomingHackathon {
  id: string;
  name: string;
  eventTitle: string;
  deadlineText: string;
  /** Optional ISO-8601 timestamp with year & time; countdown renders only when verified */
  verifiedDeadlineIso: string | null;
  associatedTeam: string;
  description: string;
  registrationUrl: string;
  registrationStatus: 'Upcoming' | 'Registered' | 'Open';
}

export interface ParticipatedHackathon {
  id: string;
  name: string;
  date: string;
  organiser: string;
  participatingTeam: string;
  projectSubmitted: string;
  achievement: string;
  eventWebsite?: string;
}

export interface HackathonAchievement {
  id: string;
  title: string;
  eventName: string;
  teamName: string;
  description: string;
}

export interface ResearchDirection {
  id: string;
  title: string;
  category: string;
  summary: string;
  accent: AccentTheme;
  iconName:
    | 'brain'
    | 'bot'
    | 'sparkles'
    | 'heart-pulse'
    | 'wifi'
    | 'layers'
    | 'compass'
    | 'cpu';
}

export interface RoadmapMilestone {
  id: string;
  phase: string;
  title: string;
  status: 'Active' | 'In Progress' | 'Research' | 'Horizon';
  summary: string;
  items: string[];
  accent: AccentTheme;
}
