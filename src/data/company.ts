import type { CompanyConfig } from '@/types';

/**
 * Central company configuration for Technew Dynamics.
 * Update logo, contact links, and copy here without touching UI components.
 */
export const COMPANY_CONFIG: CompanyConfig = {
  name: 'Technew Dynamics',
  monogram: 'TD',
  logoPath: '/assets/branding/technew-dynamics-logo.jpg',
  tagline: 'INNOVATION • ENGINEERING • TECHNOLOGY',
  hero: {
    headline: 'Engineering Intelligent Futures.',
    supportingText:
      'We build intelligent systems, advanced engineering solutions, and next-generation digital products to solve meaningful real-world problems.',
    primaryCta: 'Explore Our Work',
    secondaryCta: 'Meet Our Teams',
  },
  about: {
    title: 'Building What Comes Next.',
    paragraphs: [
      'Technew Dynamics is an innovation-driven technology company focused on developing intelligent solutions through engineering, artificial intelligence, medical hardware, and software development.',
      'Our teams work across multiple technology domains to transform innovative ideas into practical products and meaningful real-world applications.',
    ],
    capabilities: [
      {
        id: 'medical-technology',
        title: 'Medical Technology',
        subtitle: 'Division 01',
        description:
          'Hardware engineering and applied healthcare research focused on practical, accessible medical technology solutions.',
        accent: 'cyan',
        iconName: 'cpu',
      },
      {
        id: 'agentic-ai-agi',
        title: 'Agentic AI & AGI',
        subtitle: 'Division 02',
        description:
          'Adaptive, autonomous AI architectures and personalised learning intelligence designed to augment human potential.',
        accent: 'violet',
        iconName: 'brain',
      },
      {
        id: 'software-engineering',
        title: 'Software Engineering',
        subtitle: 'Division 03',
        description:
          'Production-grade digital platforms, scalable web and mobile applications, and reliable operational software systems.',
        accent: 'gold',
        iconName: 'code',
      },
    ],
  },
  contact: {
    title: "Have an Idea? Let's Engineer It.",
    description:
      'We believe meaningful innovation begins with ambitious ideas and collaborative engineering.',
    // Populate these fields when official Technew Dynamics channels are ready:
    email: null,
    linkedinUrl: null,
    instagramUrl: 'https://www.instagram.com/technewdynamics/',
    otherLinks: [],
  },
};
