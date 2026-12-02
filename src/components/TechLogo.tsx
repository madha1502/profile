import React from 'react';
import {
  BarChart3,
  Binary,
  Blocks,
  Braces,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  ListChecks,
  Network,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';

interface TechLogoProps {
  logoKey: string;
  className?: string;
}

/**
 * Refined crisp technology marks styled in Apple monochrome silver/graphite tones
 * so every technology maintains official silhouette recognition without garish clutter.
 */
export const TechLogo: React.FC<TechLogoProps> = ({ logoKey, className = 'w-4 h-4' }) => {
  switch (logoKey) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'angular':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L3.5 5.6L4.9 16.8L12 21.5L19.1 16.8L20.5 5.6L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12 6.5L7.6 16.2H9.6L10.5 14H13.5L14.4 16.2H16.4L12 6.5Z" fill="currentColor" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C8.5 3 8.8 4.6 8.8 4.6V6.8H12.2V7.6H7.2C7.2 7.6 4.5 7.3 4.5 11.4C4.5 15.5 6.8 15.3 6.8 15.3H8.3V13.4C8.3 13.4 8.2 11 10.6 11H14.2C14.2 11 16.2 11 16.2 9V5.4C16.2 5.4 16.5 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M12 21C15.5 21 15.2 19.4 15.2 19.4V17.2H11.8V16.4H16.8C16.8 16.4 19.5 16.7 19.5 12.6C19.5 8.5 17.2 8.7 17.2 8.7H15.7V10.6C15.7 10.6 15.8 13 13.4 13H9.8C9.8 13 7.8 13 7.8 15V18.6C7.8 18.6 7.5 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="10.4" cy="5.3" r="0.8" fill="currentColor" />
          <circle cx="13.6" cy="18.7" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 12H16V15.5C16 17.7 14.2 19.5 12 19.5H10C7.8 19.5 6 17.7 6 15.5V12Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M16 13H18C19.1 13 20 13.9 20 15C20 16.1 19.1 17 18 17H16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9 8.8C9 7.3 10.5 6.8 10.5 5.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M13 8.8C13 7.3 14.5 6.8 14.5 5.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M5 21.5H17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 10.2C7.4 7.5 9.2 6.5 12 7.2C13.6 7.6 14.5 8.8 15.6 9.3C16.8 9.8 18 9.4 18.8 8.2C17.9 10.9 16.1 11.9 13.3 11.2C11.7 10.8 10.8 9.6 9.7 9.1C8.5 8.6 7.3 9 6.5 10.2Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path
            d="M5.2 15.5C6.1 12.8 7.9 11.8 10.7 12.5C12.3 12.9 13.2 14.1 14.3 14.6C15.5 15.1 16.7 14.7 17.5 13.5C16.6 16.2 14.8 17.2 12 16.5C10.4 16.1 9.5 14.9 8.4 14.4C7.2 13.9 6 14.3 5.2 15.5Z"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M9.5 15V9.5L14.5 15V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'springboot':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M18.8 5.2C15.5 5 11.1 5.9 8.1 8.9C5.1 11.9 4.5 15.9 6.2 18.2C8.5 19.9 12.5 19.3 15.5 16.3C18.5 13.3 19.2 8.7 18.8 5.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M6.5 18L13.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path d="M13 6.5L8.5 13H12L11 17.5L15.5 11H12L13 6.5Z" fill="currentColor" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10V15.2C10.5 16.2 9.9 16.8 8.9 16.8C8.3 16.8 7.9 16.5 7.6 16.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.4 11.1C16 10.4 15.4 10 14.5 10C13.6 10 13 10.5 13 11.3C13 12.1 13.6 12.4 14.7 12.9C15.9 13.4 16.7 13.9 16.7 15C16.7 16.1 15.8 16.8 14.5 16.8C13.4 16.8 12.7 16.3 12.3 15.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'html':
      return <Globe className={className} aria-hidden="true" />;
    case 'css':
      return <Layers className={className} aria-hidden="true" />;
    case 'sql':
    case 'mysql':
    case 'sqlite':
    case 'dbms':
      return <Database className={className} aria-hidden="true" />;
    case 'mongodb':
      return <Server className={className} aria-hidden="true" />;
    case 'selenium':
    case 'assertions':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'testng':
    case 'suites':
      return <ListChecks className={className} aria-hidden="true" />;
    case 'automation':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case 'git':
    case 'github':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'vscode':
      return <Terminal className={className} aria-hidden="true" />;
    case 'powerbi':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'msoffice':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'neural':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'ml':
    case 'datascience':
      return <Cpu className={className} aria-hidden="true" />;
    case 'tree':
    case 'cluster':
      return <Network className={className} aria-hidden="true" />;
    case 'data':
      return <Workflow className={className} aria-hidden="true" />;
    case 'oop':
      return <Blocks className={className} aria-hidden="true" />;
    case 'dsa':
      return <Binary className={className} aria-hidden="true" />;
    case 'agile':
      return <RefreshCw className={className} aria-hidden="true" />;
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
};
