export type ProjectCategory = 'All' | 'Full Stack' | 'AI / ML' | 'Web Applications' | 'Other';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  extendedOverview: string;
  features: string[];
  technologies: string[];
  /** Verified GitHub repository URL, or null if awaiting public publication */
  repoUrl: string | null;
  /** Verified live demo URL discovered from GitHub repo metadata, or null */
  liveUrl: string | null;
  /** Cover artwork path (custom screenshot upload overrides this locally) */
  coverImage?: string;
  /** Architectural motif label used for bespoke typographic covers when no raster image is set */
  visualCode: string;
  featured?: boolean;
  repoStatusNote?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full Stack',
  'AI / ML',
  'Web Applications',
  'Other',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mchat',
    title: 'mChat – Unified Real-Time Messaging Platform',
    shortTitle: 'mChat',
    tagline: 'Real-time communication, WebRTC media, and omnichannel messaging.',
    category: 'Full Stack',
    description:
      'A unified real-time messaging platform built using React and Java Spring Boot with low-latency socket communication, WebRTC calling, and two-factor authentication.',
    extendedOverview:
      'Engineered with a Java Spring Boot backend and Netty-SocketIO event transport paired with a React and Tailwind CSS client. Supports private and group chats, peer-to-peer WebRTC audio, video, and screen sharing, Gmail OTP two-factor verification, presence tracking, and WhatsApp Business Cloud API connectivity.',
    features: [
      'Private and group real-time messaging',
      'WebRTC video, voice calling, and screen sharing',
      'Gmail OTP two-factor authentication',
      'Message delivery receipts and live presence tracking',
      'WhatsApp Business Cloud API integration',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'React',
      'Tailwind CSS',
      'WebRTC',
      'Netty-SocketIO',
    ],
    repoUrl: 'https://github.com/madha1502/mChat',
    liveUrl: 'https://m-chat-dusky.vercel.app',
    coverImage: '/src/assets/images/project_mchat_cover_1796208600704.jpg',
    visualCode: 'RT-COMMS · JAVA 21',
    featured: true,
  },
  {
    id: 'hapams',
    title: 'HAPAMS – Hostel Academic Performance Analytics Management System',
    shortTitle: 'HAPAMS',
    tagline: 'Hostel operations and academic analytics in a role-based workspace.',
    category: 'Web Applications',
    description:
      'A full-stack application designed to manage hostel residential operations alongside student academic performance tracking and reporting.',
    extendedOverview:
      'Architected with separated React + Vite frontend and Node.js + Express REST API backend modules. Provides floor and room allocation workflows, bulk student imports, structured reporting dashboards, and role-based interfaces for administrators and wardens.',
    features: [
      'Centralized student records and bulk student import',
      'Floor and room occupancy management',
      'Academic performance tracking and analytics dashboards',
      'Role-based views and administrative reports',
      'Separated Express REST API and Vite frontend architecture',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express'],
    repoUrl: 'https://github.com/madha1502/HAPAMS',
    liveUrl: 'https://hapams.vercel.app',
    coverImage: '/src/assets/images/project_hapams_cover_1796208602086.jpg',
    visualCode: 'OPS-MATRIX · NODE',
    featured: true,
  },
  {
    id: 'password-reset-bot',
    title: 'AI-Powered Password Reset Bot',
    shortTitle: 'Password Reset Bot',
    tagline: 'Automated IT helpdesk recovery with stateful verification and audit logs.',
    category: 'AI / ML',
    description:
      'An automated IT helpdesk password reset system that guides users through conversational identity verification, OTP confirmation, and audited credential recovery.',
    extendedOverview:
      'Combines a FastAPI and SQLAlchemy backend with SQLite persistence for users, OTP tokens, chat sessions, and audit logs, powered by local Llama 3.2 via Ollama with a deterministic rule-engine fallback and a Next.js + React interface.',
    features: [
      'Stateful conversational AI assistant via Ollama',
      'Multi-step identity verification against user records',
      '6-digit OTP verification workflow',
      'Secure password update flow with session tracking',
      'Comprehensive audit log recording for IT compliance',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'SQLite',
      'SQLAlchemy',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Ollama',
    ],
    repoUrl: 'https://github.com/madha1502/Password_reset_Bot',
    liveUrl: 'https://password-reset-bot-five.vercel.app',
    coverImage: '/src/assets/images/project_password_bot_cover_1796208604201.jpg',
    visualCode: 'SEC-AGENT · FASTAPI',
    featured: true,
  },
  {
    id: 'ai-driver-safety',
    title: 'AI Driver Safety Platform',
    shortTitle: 'AI Driver Safety',
    tagline: 'Driving-risk intelligence combining ML, vector similarity search, and RAG.',
    category: 'AI / ML',
    description:
      'An intelligent driving-risk monitoring application combining machine learning, semantic search on Endee Vector Database, and explainable AI insights.',
    extendedOverview:
      'Monitors real-time driving risk factors using GPS telemetry and weather-aware scoring, retrieves historically similar risk scenarios through Endee Vector Database semantic search, and surfaces explainable AI narratives and interactive Plotly visualizations inside Streamlit.',
    features: [
      'Real-time driving-risk detection and event logging',
      'Browser GPS monitoring and weather-aware risk analysis',
      'Semantic similarity search built on Endee Vector Database',
      'Explainable AI (RAG) safety narratives',
      'Interactive analytics dashboard built with Streamlit and Plotly',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'Machine Learning',
      'Endee Vector Database',
      'RAG',
      'Plotly',
    ],
    repoUrl: 'https://github.com/madha1502/ai-driver-safety',
    liveUrl: null,
    coverImage: '/src/assets/images/project_driver_safety_cover_1796208604742.jpg',
    visualCode: 'RISK-RAG · ENDEE',
  },
  {
    id: 'college-super-app',
    title: 'College Super App',
    shortTitle: 'College Super App',
    tagline: 'Unified campus ecosystem spanning mobile clients and cloud services.',
    category: 'Full Stack',
    description:
      'A unified campus ecosystem bringing academic administration, attendance, timetable, placements, and student services into a single modular platform.',
    extendedOverview:
      'Designed around a modular monolith backend powered by Node.js, Express, PostgreSQL, Redis caching, and Firebase services, paired with a cross-platform Flutter and Dart mobile client covering student, faculty, and placement workflows.',
    features: [
      'Student and faculty administration with role-based access',
      'Attendance tracking, timetables, assignments, and study materials',
      'Placement management and campus event coordination',
      'Structured campus complaint tracking workflow',
      'PostgreSQL persistence with Redis caching and Firebase services',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Redis',
      'Firebase',
    ],
    repoUrl: 'https://github.com/madha1502/College-Super-Application',
    liveUrl: null,
    coverImage: '/src/assets/images/project_campus_superapp_cover_1796208609971.jpg',
    visualCode: 'CAMPUS-OS · FLUTTER',
  },
  {
    id: 'ai-placement-prep',
    title: 'AI Placement Test & Interview Preparation Platform',
    shortTitle: 'AI Placement Prep',
    tagline: 'Adaptive placement mock tests, aptitude drills, and AI-assisted mentoring.',
    category: 'AI / ML',
    description:
      'An intelligent placement preparation platform designed to help students sharpen technical assessments, aptitude readiness, and interview performance.',
    extendedOverview:
      'Focused on structured placement readiness with company-aligned mock tests, adaptive practice recommendations, AI-assisted mentoring feedback, competitive leaderboards, and progression milestones. Repository URL and verified stack can be configured directly in src/data/projects.ts once published publicly.',
    features: [
      'Company-specific mock tests and structured aptitude practice',
      'AI-assisted mentoring and personalized improvement feedback',
      'Adaptive learning paths based on assessment performance',
      'Leaderboards, gamified XP, and progress milestones',
    ],
    technologies: [],
    repoUrl: null,
    liveUrl: null,
    visualCode: 'ADAPTIVE-PREP · CONFIGURABLE',
    repoStatusNote: 'Repository URL configurable in src/data/projects.ts',
  },
  {
    id: 'modern-agri',
    title: 'Modern Agriculture (Modern-Agri)',
    shortTitle: 'Modern-Agri',
    tagline: 'Technology-focused agriculture initiative currently initialized on GitHub.',
    category: 'Other',
    description:
      'A technology-focused agriculture repository initialized on GitHub to explore data-driven digital tooling for modern farming workflows.',
    extendedOverview:
      'Verified from the public repository madha1502/Modern-Agri: currently at initial repository setup (LICENSE and README initialized on main) as development architecture and modules are being prepared. Check the GitHub repository for upcoming commits and releases.',
    features: [
      'Public repository initialized with open-source licensing',
      'Scoped for practical digital agriculture workflows',
      'Active development workspace hosted on GitHub',
    ],
    technologies: [],
    repoUrl: 'https://github.com/madha1502/Modern-Agri',
    liveUrl: null,
    visualCode: 'AGRI-INIT · GITHUB',
    repoStatusNote: 'Repository initialized — detailed modules in progress',
  },
];
