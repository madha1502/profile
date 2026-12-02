export interface SkillItem {
  name: string;
  logoKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    summary: 'Core languages for backend systems, scripting, and relational querying.',
    skills: [
      { name: 'Java', logoKey: 'java' },
      { name: 'Python', logoKey: 'python' },
      { name: 'SQL', logoKey: 'sql' },
      { name: 'HTML', logoKey: 'html' },
      { name: 'CSS', logoKey: 'css' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Component-driven interfaces with responsive architecture.',
    skills: [
      { name: 'React.js', logoKey: 'react' },
      { name: 'Angular', logoKey: 'angular' },
      { name: 'JavaScript', logoKey: 'javascript' },
      { name: 'Tailwind CSS', logoKey: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    summary: 'RESTful APIs, real-time services, and enterprise server frameworks.',
    skills: [
      { name: 'Node.js', logoKey: 'nodejs' },
      { name: 'Spring Boot', logoKey: 'springboot' },
      { name: 'FastAPI', logoKey: 'fastapi' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    summary: 'Relational, document, and embedded persistence layers.',
    skills: [
      { name: 'MySQL', logoKey: 'mysql' },
      { name: 'MongoDB', logoKey: 'mongodb' },
      { name: 'SQLite', logoKey: 'sqlite' },
    ],
  },
  {
    id: 'testing',
    title: 'Software Testing',
    summary: 'Automated browser verification, assertion frameworks, and test suites.',
    skills: [
      { name: 'Selenium WebDriver', logoKey: 'selenium' },
      { name: 'TestNG', logoKey: 'testng' },
      { name: 'Test Automation', logoKey: 'automation' },
      { name: 'Assertions', logoKey: 'assertions' },
      { name: 'Test Suites', logoKey: 'suites' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    summary: 'Version control, IDE environments, and analytical reporting tools.',
    skills: [
      { name: 'Git', logoKey: 'git' },
      { name: 'GitHub', logoKey: 'github' },
      { name: 'VS Code', logoKey: 'vscode' },
      { name: 'Power BI', logoKey: 'powerbi' },
      { name: 'MS Office', logoKey: 'msoffice' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    summary: 'Supervised, unsupervised, and neural modeling foundations.',
    skills: [
      { name: 'Linear Regression', logoKey: 'ml' },
      { name: 'Logistic Regression', logoKey: 'ml' },
      { name: 'Decision Trees', logoKey: 'tree' },
      { name: 'K-Means', logoKey: 'cluster' },
      { name: 'KNN', logoKey: 'cluster' },
      { name: 'Neural Networks', logoKey: 'neural' },
      { name: 'Data Preprocessing', logoKey: 'data' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    summary: 'Computer science fundamentals and iterative engineering practices.',
    skills: [
      { name: 'OOP', logoKey: 'oop' },
      { name: 'Data Structures', logoKey: 'dsa' },
      { name: 'DBMS', logoKey: 'dbms' },
      { name: 'Data Science', logoKey: 'datascience' },
      { name: 'Agile Development', logoKey: 'agile' },
    ],
  },
];
