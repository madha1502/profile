export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  project?: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  status: string;
  details: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infosys-springboard',
    role: 'Full Stack Development Intern',
    organization: 'Infosys Springboard',
    location: 'Remote',
    period: 'November 2025 – January 2026',
    project: 'HireHelper – On-Demand Task Assistance App',
    description:
      'Built responsive Angular JS frontend interfaces and integrated external APIs to support core task-assistance functionality.',
    highlights: [
      'Developed responsive frontend components for task discovery and booking workflows.',
      'Integrated external APIs to connect client views with live backend operations.',
      'Collaborated through agile development sprints with iterative code reviews.',
      'Gained practical end-to-end full-stack software engineering experience.',
    ],
  },
  {
    id: 'lets-game-tech',
    role: 'AI, ML & DL Intern',
    organization: "Let's Game Tech",
    location: 'Coimbatore',
    period: 'June 2024 – July 2024',
    description:
      'Developed foundational knowledge in artificial intelligence, machine learning, and deep learning through hands-on training and guided exercises.',
    highlights: [
      'Practiced supervised and unsupervised learning workflows on structured datasets.',
      'Explored neural network fundamentals and data preprocessing pipelines.',
      'Completed guided applied exercises bridging theory with Python implementations.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-aids',
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    institution: 'V.S.B Engineering College, Karur',
    period: '2023 – 2027',
    grade: 'CGPA: 8.54 / 10',
    status: 'Ongoing',
    details:
      'Focused on machine learning, data structures, database management systems, full-stack software engineering, and automated software testing.',
  },
  {
    id: 'class-xii',
    degree: 'Class XII (Higher Secondary)',
    institution: 'Sankar Ponnar Higher Secondary School, Palani',
    period: 'Higher Secondary',
    grade: '86.5%',
    status: 'Completed',
    details: 'Built strong foundations in mathematics, analytical reasoning, and computer science.',
  },
  {
    id: 'class-x',
    degree: 'Class X (Secondary School)',
    institution: 'Devi Matriculation Higher Secondary School, Palani',
    period: 'Secondary',
    grade: 'All Pass',
    status: 'Completed',
    details: 'Completed secondary schooling with strong academic discipline and STEM interest.',
  },
];
