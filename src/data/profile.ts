export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  year?: string;
  icon: 'trophy' | 'award' | 'users' | 'presentation' | 'sparkles' | 'briefcase';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  /** Optional local image path under /public/certificates/... */
  defaultImage?: string;
}

export const PROFILE = {
  name: 'Madhavan K',
  monogram: 'MK.',
  headline: 'AI & Data Science Undergraduate | Full-Stack Developer | Software Engineer',
  roles: [
    'Full-Stack Developer',
    'AI & Data Science Student',
    'Software Engineer',
    'Problem Solver',
  ],
  tagline: 'Building intelligent solutions. Engineering meaningful experiences.',
  heroDescription:
    'I build practical applications that combine software engineering, automation, and intelligent technologies to solve real-world problems.',
  availability: 'Open to Software Engineering & AI Internships',
  location: 'Tamil Nadu, India',
  email: 'madhavankannan657@gmail.com',
  phone: '+91-93613 19621',
  phoneHref: 'tel:+919361319621',
  githubUrl: 'https://github.com/madha1502',
  githubUsername: 'madha1502',
  linkedinUrl: 'https://www.linkedin.com/in/madhavan-02jan2006',
  linkedinHandle: 'in/madhavan-02jan2006',
  resumeUrl: '/Madhavan_K_Resume.pdf',
  resumeFileName: 'Madhavan_K_Resume.pdf',
  /**
   * Drop your own portrait at /public/profile-photo.jpg to display it automatically
   * in the Hero glass composition without changing any component code.
   */
  localProfilePhotoPath: '/profile-photo.jpg',
  heroArtwork: '/src/assets/images/hero_glass_sculpture_1796208602447.jpg',
  aboutParagraphs: [
    'I am Madhavan K, an Artificial Intelligence and Data Science undergraduate at V.S.B Engineering College.',
    'My interests include full-stack development, AI-powered applications, software testing, data-driven systems, and building products that solve real-world problems.',
    'During my academic journey, I have worked on multiple software projects involving modern frontend technologies, backend development, database systems, AI integration, and automation.',
    'I believe in learning by building, improving through experimentation, and creating technology that makes a meaningful difference.',
  ],
  aboutHighlights: [
    { label: 'Education', value: 'B.Tech AI & Data Science' },
    { label: 'CGPA', value: '8.54 / 10' },
    { label: 'Graduation', value: '2027' },
    { label: 'Location', value: 'Tamil Nadu, India' },
  ],
} as const;

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'codevita',
    title: 'TCS CodeVita Season 13',
    subtitle: 'Global Rank 11,754',
    detail: 'Ranked internationally among competitive programmers solving algorithmic engineering challenges.',
    year: '2026',
    icon: 'trophy',
  },
  {
    id: 'nasscom-gold',
    title: 'NASSCOM FutureSkills Prime',
    subtitle: 'Gold Certification — 82%',
    detail: 'Completed the Certificate Program in AI & Machine Learning with Gold distinction.',
    year: '2026',
    icon: 'award',
  },
  {
    id: 'student-coordinator',
    title: 'Student Coordinator',
    subtitle: 'AI & Data Science Department',
    detail: 'Coordinating academic events, technical sessions, and student initiatives within the department.',
    icon: 'users',
  },
  {
    id: 'workshop-organizer',
    title: 'Workshop Organizer',
    subtitle: "Student's Gateway to AI, ML & DL",
    detail: 'Organized hands-on technical workshops introducing peers to applied artificial intelligence and deep learning.',
    icon: 'presentation',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI — TATA iON Job Primer',
    subtitle: 'Applied AI Program',
    detail: 'Completed foundational industry training focused on autonomous agentic AI workflows and enterprise readiness.',
    icon: 'sparkles',
  },
  {
    id: 'infosys-internship',
    title: 'Infosys Springboard Internship',
    subtitle: 'Full Stack Development — HireHelper',
    detail: 'Delivered responsive Angular frontend modules and API integrations across agile engineering sprints.',
    year: '2025 – 2026',
    icon: 'briefcase',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
    category: 'Core Programming',
  },
  {
    id: 'infosys-python',
    title: 'Basics in Python',
    issuer: 'Infosys Springboard',
    category: 'Programming Fundamentals',
  },
  {
    id: 'nasscom-aiml',
    title: 'AI & Machine Learning',
    issuer: 'NASSCOM FutureSkills Prime',
    category: 'Gold Certification · 82%',
  },
  {
    id: 'infosys-fullstack',
    title: 'Full Stack Development Internship',
    issuer: 'Infosys Springboard',
    category: 'Applied Engineering',
  },
];
