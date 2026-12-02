import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] py-10 sm:py-12 px-4 sm:px-6 mt-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <span className="font-display text-base font-bold text-[#F5F5F7] tracking-tight">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline text-white/20" aria-hidden="true">
            ·
          </span>
          <p className="text-sm text-[#A1A1AA]">
            Designed &amp; Built by {PROFILE.name}.
          </p>
          <span className="hidden sm:inline text-white/20" aria-hidden="true">
            ·
          </span>
          <p className="text-xs text-[#71717A] tabular-nums">
            &copy; {currentYear} {PROFILE.name}
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A1A1AA] hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A1A1AA] hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[#A1A1AA] hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-[#D4D4D8] hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-colors whitespace-nowrap"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#B7C4D8]" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
