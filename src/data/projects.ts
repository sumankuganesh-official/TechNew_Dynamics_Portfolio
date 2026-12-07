import type { ProjectItem } from '@/types';

/**
 * Central Innovation Lab projects registry.
 * Add new projects here; UI sections and modals read from this file automatically.
 *
 * IMPORTANT: Do not move any project to `lifecycleGroup: 'completed'` unless
 * its status is explicitly completed.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'neonatal-jaundice',
    code: 'PROJECT 01',
    title: 'Neonatal Jaundice',
    category: 'Medical Hardware',
    teamId: 'medical-hardware',
    teamName: 'Medical Hardware Team',
    lifecycleGroup: 'currently-working',
    status: 'In Development / Research',
    accent: 'cyan',
    shortDescription:
      'Medical hardware research and development focused on neonatal jaundice-related technology.',
    fullDescription:
      'A medical hardware engineering initiative exploring innovative approaches to neonatal jaundice-related technology. The team focuses on engineering, hardware development, and research toward meaningful healthcare applications.',
    coverImage: '/assets/projects/neonatal-jaundice/cover.webp',
    features: [
      'Dedicated medical hardware research & exploration',
      'Focus on neonatal jaundice healthcare applications',
      'Engineering-first prototyping approach',
    ],
    focusAreas: ['Medical Hardware', 'Healthcare Engineering', 'Applied Research'],
    memberIds: [
      'rishi-vignesh',
      'suhel-khan',
      'sanjay',
      'ramu',
      'suman-k',
      'vairamuthu',
      'logeshwaran',
    ],
  },
  {
    id: 'ai-tutor-x',
    code: 'PROJECT 02',
    title: 'AI Tutor X',
    category: 'Agentic AI & AGI',
    teamId: 'agentic-ai-agi',
    teamName: 'Agentic AI – AGI Team',
    lifecycleGroup: 'currently-working',
    status: 'Active Development',
    accent: 'violet',
    shortDescription:
      'An AI-powered adaptive learning mentor that creates personalised academic roadmaps, concept explanations, practical activities, and quizzes.',
    fullDescription:
      "AI Tutor X is an AI-powered personalised learning mentor that transforms a student's syllabus and academic information into a structured daily learning roadmap. It generates personalised learning schedules, concept explanations, practical activities, and quizzes. The system adapts according to individual student and classroom progress, helping teachers focus more on mentoring and less on repetitive academic planning. The long-term vision is to develop more intelligent, adaptive, and autonomous educational systems.",
    coverImage: '/assets/projects/ai-tutor-x/cover.webp',
    features: [
      'Syllabus-to-daily learning roadmap generation',
      'Personalised schedules, concept explanations, and practical activities',
      'Adaptive quizzes aligned with student and classroom progress',
      'Supports teachers by reducing repetitive academic planning',
    ],
    focusAreas: ['Agentic AI', 'Adaptive Education', 'Autonomous Systems'],
    memberIds: ['suman-k', 'ganesh-kumar-s', 'kishore-n'],
  },
  {
    id: 'foody',
    code: 'PROJECT 03',
    title: 'FOodY',
    category: 'Software Engineering',
    teamId: 'foody-software',
    teamName: 'FOodY – Software Engineering Team',
    lifecycleGroup: 'currently-working',
    status: 'Active Development — Production Readiness',
    accent: 'gold',
    shortDescription:
      'A digital campus food ordering platform connecting students, food outlets, and management operations.',
    fullDescription:
      'FOodY is a campus-focused food ordering application designed to simplify food ordering and restaurant operations within college environments. The platform connects students with food outlets through a digital ordering experience, while providing dedicated management functionality for participating hotels and administrators. The current company priority is to bring FOodY to production readiness and establish it as our first major software product.',
    coverImage: '/assets/projects/foody/cover.webp',
    screenshots: [],
    features: [
      'Digital food ordering experience tailored for college campuses',
      'Dedicated outlet & hotel management workflows',
      'Administrator oversight and operational controls',
      'Priority path to production readiness',
    ],
    focusAreas: ['Campus Commerce', 'Full-Stack Software', 'Operational Systems'],
    memberIds: ['suman-k', 'kishore-n', 'ganesh-kumar-s', 'sarathi-s'],
  },
];
