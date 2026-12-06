import type { RoadmapMilestone } from '@/types';

/**
 * Company Roadmap milestones.
 * Add or update phases here without promising unverified release dates.
 */
export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'current-projects',
    phase: 'Phase 01',
    title: 'Current Projects',
    status: 'Active',
    summary:
      'Executing core engineering across our active divisions in software, agentic AI, and medical hardware.',
    items: [
      'FOodY campus food ordering platform — advancing toward production readiness',
      'AI Tutor X — active development of adaptive syllabus-to-roadmap learning',
      'Neonatal Jaundice — ongoing medical hardware engineering & research',
    ],
    accent: 'cyan',
  },
  {
    id: 'product-development',
    phase: 'Phase 02',
    title: 'Product Development',
    status: 'In Progress',
    summary:
      'Establishing production-grade reliability, operational tooling, and scalable architectures for flagship offerings.',
    items: [
      'Bringing FOodY to full production readiness as our first major software product',
      'Validating AI Tutor X adaptive workflows in competitive innovation challenges',
      'Iterative hardware prototyping and clinical-relevance testing',
    ],
    accent: 'gold',
  },
  {
    id: 'research-innovation',
    phase: 'Phase 03',
    title: 'Research & Innovation',
    status: 'Research',
    summary:
      'Expanding foundational R&D across Core Team Hardware, Agentic AI, and cross-disciplinary engineering.',
    items: [
      'Core Team Hardware foundational exploration and embedded prototyping',
      'Multi-agent reasoning and adaptive educational system architectures',
      'Participation in global AI and autonomous systems hackathons',
    ],
    accent: 'violet',
  },
  {
    id: 'future-technology-goals',
    phase: 'Phase 04',
    title: 'Future Technology Goals',
    status: 'Horizon',
    summary:
      'Long-term direction toward autonomous technologies, AGI research, IoT ecosystems, and next-generation engineering.',
    items: [
      'Intelligent, adaptive, and autonomous educational ecosystems',
      'Converged AI, IoT, and medical hardware solutions',
      'Scalable engineering platforms solving meaningful real-world problems',
    ],
    accent: 'violet',
  },
];
