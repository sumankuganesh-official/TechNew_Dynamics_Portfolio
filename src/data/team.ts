import type { TeamDivision, TeamMember } from '@/types';

/**
 * Central directory of all Technew Dynamics members.
 * Members appearing across multiple teams share a single central profile here.
 *
 * To update a member's photo, place their portrait at the path specified in `photo`
 * (e.g., public/assets/team/suman-k.jpg).
 * Update `role`, `bio`, `skills`, `linkedinUrl`, and `portfolioUrl` as details become available.
 */
export const TEAM_MEMBERS: Record<string, TeamMember> = {
  'rishi-vignesh': {
    id: 'rishi-vignesh',
    name: 'Rishi Vignesh',
    initials: 'RV',
    photo: '/assets/team/rishi-vignesh.jpg',
    role: 'Team leader',
    bio: "ECE undergraduate with a strong interest in hardware engineering, embedded systems, and technical innovation. Focused on hardware development, system integration, and delivering efficient engineering solutions through collaborative execution",
    skills: ["Communication", "Leadership"],
    linkedinUrl: 'https://www.linkedin.com/in/rishi-vignesh-856a52443/',
    portfolioUrl: null,
    teamIds: ['medical-hardware'],
  },
  'suhel-khan': {
    id: 'suhel-khan',
    name: 'Suhel Khan',
    initials: 'SK',
    photo: '/assets/team/suhel-khan.jpg',
    role: 'Technical product manager',
    bio: 'Passionate researcher interested in healthcare innovation, medical technology, and early detection of neonatal jaundice',
    skills: ["Research and Analysis", "Collecting Data"],
    linkedinUrl: 'https://www.linkedin.com/in/suhel-khan-161642454/',
    portfolioUrl: null,
    teamIds: ['medical-hardware'],
  },
  sanjay: {
    id: 'sanjay',
    name: 'Sanjay',
    initials: 'SJ',
    photo: '/assets/team/sanjay.jpg',
    role: 'System Architect',
    bio: "Engineering Student | ECE Technology & Innovation Enthusiast Passionate About Learning Focused on Personal Growth Aspiring Semiconductor Professional Driven by Ambition and Purpose Building a Better Future  ",
    skills: [],
    linkedinUrl: 'https://www.linkedin.com/in/sanjay-r-481319441/',
    portfolioUrl: null,
    teamIds: ['medical-hardware'],
  },
  ramu: {
    id: 'ramu',
    name: 'Ramu',
    initials: 'RM',
    photo: '/assets/team/ramu.jpg',
    role: 'Programmer Manager',
    bio: "I enjoy learning new skills, exploring creative ideas, and solving real-world problems through technology. I am developing my knowledge in C programming, problem-solving, analytical thinking, and IoT-based projects",
    skills: ["Tech-Driven Thinking,Business & Tech Awareness,Creative Innovation"],
    linkedinUrl: 'https://www.linkedin.com/in/ramu-r-b58a6a44a',
    portfolioUrl: null,
    teamIds: ['medical-hardware'],
  },
  'suman-k': {
    id: 'suman-k',
    name: 'Suman K',
    initials: 'SK',
    photo: '/assets/team/suman-k.jpg',
    role: 'AI Engineer and Founder',
    bio: "Suman K. is an Electronics and Communication Engineering student at Rajalakshmi Institute of Technology, Chennai, and the Founder of Technew Dynamics. Passionate about emerging technologies, he focuses on building innovative solutions at the intersection of Artificial Intelligence, Embedded Systems, IoT, and Automation.",
    skills: ["AI/ML", "Software Development", "Basic Electronics"],
    linkedinUrl: "https://www.linkedin.com/in/suman-kuganesh-00129b436/",
    portfolioUrl: null,
    teamIds: ['agentic-ai-agi', 'foody-software', 'medical-hardware'],
  },
  'ganesh-kumar-s': {
    id: 'ganesh-kumar-P',
    name: 'Ganesh Kumar P',
    initials: 'GK',
    photo: '/assets/team/ganesh-kumar-s.jpg',
    role: 'AI Engineer and Full Stack Developer',
    bio: "Hi, I’m Ganesh Kumar. I’m a first-year engineering student who builds full-stack web apps and Applications.I work across the full stack—building responsive web apps with React, Node.js, Tailwind CSS, and Supabase, integrating AI workflows via the Gemini API, and shipping standalone Android applications.",
    skills: ["AI/ML", "Software Development", "Basic Electronics"],
    linkedinUrl: 'https://www.linkedin.com/in/ganesh-kumar-p-15753b42a/',
    portfolioUrl: null,
    teamIds: ['agentic-ai-agi', 'foody-software'],
  },
  'kishore-n': {
    id: 'kishore-n',
    name: 'Kishore N',
    initials: 'KN',
    photo: '/assets/team/kishore-n.jpg',
    role: "Full Stack Developer",
    bio: "Hi, I'm Kishore N, a First-Year Computer Science and Engineering student and Full-Stack Developer passionate about building modern, scalable, and user-focused applications.I work across the full stack, developing responsive web applications using React.js, Node.js, Tailwind CSS, and Supabase. I also integrate AI-powered features using the Google Gemini API and build standalone Android applications. I'm interested in solving real-world problems through technology, exploring emerging tools, and transforming innovative ideas into functional software products.Tech Stack: React.js | Node.js | Tailwind CSS | Supabase | JavaScript | Gemini API | Android Development Areas of Interest: Full-Stack Development | AI Integration | Web Technologies | Mobile Application Development | Software Engineering Always learning, building, experimenting, and improving.",
    skills: [],
    linkedinUrl: "https://www.linkedin.com/in/kishore-n-2b923140b/",
    portfolioUrl: null,
    teamIds: ['agentic-ai-agi', 'foody-software'],
  },
  'sarathi-s': {
    id: 'sarathi-s',
    name: 'Sarathi S',
    initials: 'SS',
    photo: '/assets/team/sarathi-s.jpg',
    role: "Business Analyst",
    bio: " Aspiring Software Developer  CSBS Student | First Year Exploring Software & Web Development Learning Java, C, Python, HTML & CSS Building Projects | Improving Coding Skills Future Software Engineer",
    skills: ["Team Collaboration", "Creative Thinking"],
    linkedinUrl: "https://www.linkedin.com/in/sarathi-s-4a0724454/",
    portfolioUrl: null,
    teamIds: ['business-analyst'],
  },
  logeshwaran: {
    id: 'logeshwaran',
    name: 'Logeswaran M V',
    initials: 'LG',
    photo: '/assets/team/logeshwaran.jpg',
    role: 'Researcher and Development',
    bio: 'I love researching and exploring new things. I enjoy discovering new ideas and gaining knowledge. I am always curious to learn and improve myself.',
    skills: [],
    linkedinUrl: "https://www.linkedin.com/in/logeswaran-m-v-265b38439/",
    portfolioUrl: null,
    teamIds: ['medical-hardware'],
  },
  vairamuthu: {
    id: 'vairamuthu',
    name: 'Vairamuthu',
    initials: 'VM',
    photo: '/assets/team/vairamuthu.jpg',
    role: "Hardware and IOT",
    bio: "Vairamuthu EE – VLSI & Design Technology Student Exploring Electronics, VLSI & C Programming Artist | Bookmark Painting Interested in AI, IoT & Innovation Learning, Improving & Growing Every Day",
    skills: [' AIML and electronics'],
    linkedinUrl: 'https://www.linkedin.com/in/vaira-muthu-8bab87433/',
    portfolioUrl: null,
    teamIds: ['medical-hardware'],
  },
};

export const TEAM_MEMBER_LIST: TeamMember[] = Object.values(TEAM_MEMBERS);

/**
 * Technology Divisions & Teams at Technew Dynamics.
 * Add new teams here and reference member IDs from TEAM_MEMBERS.
 */
export const TEAM_DIVISIONS: TeamDivision[] = [
  {
    id: 'medical-hardware',
    code: 'TEAM 01',
    name: 'Medical Hardware Team',
    shortName: 'Medical Hardware',
    domain: 'Medical Hardware Engineering',
    accent: 'cyan',
    primaryWork: 'Neonatal Jaundice',
    projectStatus: 'In Development / Research',
    description:
      'A medical hardware engineering team exploring innovative approaches to neonatal jaundice-related technology. The team focuses on engineering, hardware development, and research toward meaningful healthcare applications.',
    highlights: [
      'Neonatal healthcare hardware exploration',
      'Applied biomedical engineering research',
      'Practical clinical device prototyping',
    ],
    memberIds: [
      'rishi-vignesh',
      'suhel-khan',
      'sanjay',
      'ramu',
      'suman-k',
      'vairamuthu',
      'logeshwaran',
    ],
    featuredProjectId: 'neonatal-jaundice',
  },
  {
    id: 'agentic-ai-agi',
    code: 'TEAM 02',
    name: 'Agentic AI – AGI Team',
    shortName: 'Agentic AI & AGI',
    domain: 'Agentic AI & AGI Research',
    accent: 'violet',
    primaryWork: 'AI Tutor X',
    projectStatus: 'Active Development',
    description:
      "AI Tutor X is an AI-powered personalised learning mentor that transforms a student's syllabus and academic information into a structured daily learning roadmap. It generates personalised learning schedules, concept explanations, practical activities, and quizzes. The system adapts according to individual student and classroom progress, helping teachers focus more on mentoring and less on repetitive academic planning.",
    highlights: [
      'Syllabus-to-roadmap transformation',
      'Adaptive schedules, explanations & quizzes',
      'Long-term vision toward autonomous educational systems',
    ],
    memberIds: ['suman-k', 'ganesh-kumar-s', 'kishore-n'],
    featuredProjectId: 'ai-tutor-x',
  },
  {
    id: 'foody-software',
    code: 'TEAM 03',
    name: 'FOodY – Software Engineering Team',
    shortName: 'FOodY Software',
    domain: 'Software Engineering',
    accent: 'gold',
    primaryWork: 'FOodY',
    projectStatus: 'Active Development — Production Readiness',
    description:
      'FOodY is a campus-focused food ordering application designed to simplify food ordering and restaurant operations within college environments. The platform connects students with food outlets through a digital ordering experience, while providing dedicated management functionality for participating hotels and administrators. The current company priority is to bring FOodY to production readiness and establish it as our first major software product.',
    highlights: [
      'Student digital ordering experience',
      'Hotel & outlet order management',
      'Administrator platform operations',
    ],
    memberIds: ['suman-k', 'kishore-n', 'ganesh-kumar-s', 'sarathi-s'],
    featuredProjectId: 'foody',
  },

];

export function getMembersByIds(ids: string[]): TeamMember[] {
  return ids.map((id) => TEAM_MEMBERS[id]).filter(Boolean);
}
