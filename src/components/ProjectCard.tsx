import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  customScreenshot?: string;
  onSelect: (project: ProjectItem) => void;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  customScreenshot,
  onSelect,
  index,
}) => {
  const coverSrc = customScreenshot ?? project.coverImage;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="glass-card glass-card-interactive rounded-2xl overflow-hidden flex flex-col h-full group"
    >
      {/* 4:3 Visual Cover */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative aspect-[4/3] w-full bg-[#111318] overflow-hidden text-left block border-b border-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7C4D8]"
        aria-label={`View details for ${project.title}`}
      >
        {coverSrc ? (
          <img
            src={coverSrc}
            alt={`${project.shortTitle} architectural cover visual`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          /* Intentional Apple-style monochrome architectural SVG cover for slots without raster imagery */
          <div className="w-full h-full relative flex flex-col justify-between p-6 bg-[radial-gradient(circle_at_75%_25%,rgba(183,196,216,0.14),rgba(17,19,24,0.96)_65%)]">
            <svg
              viewBox="0 0 320 200"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-35"
            >
              <defs>
                <pattern id={`grid-${project.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="320" height="200" fill={`url(#grid-${project.id})`} />
              <circle cx="242" cy="68" r="46" stroke="rgba(183,196,216,0.35)" strokeWidth="0.9" />
              <circle cx="242" cy="68" r="24" stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" />
            </svg>
            <span className="relative text-[11px] font-mono text-[#B7C4D8] tracking-wider">
              {project.visualCode}
            </span>
            <div className="relative">
              <p className="font-display text-2xl font-semibold text-white/90 tracking-tight">
                {project.shortTitle}
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA] line-clamp-2 max-w-[85%]">
                {project.tagline}
              </p>
            </div>
          </div>
        )}

        {/* Measured contrast scrim on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090C]/75 via-transparent to-transparent" />
      </button>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
        <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
          <span className="text-[#B7C4D8] font-medium">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.liveUrl ? 'Live Demo Available' : 'Demo Coming Soon'}</span>
        </div>

        <h3 className="mt-2.5 font-display text-lg sm:text-[1.15rem] font-semibold text-[#F5F5F7] tracking-tight leading-snug">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Key Features Preview */}
        <ul className="mt-4 space-y-1.5 text-xs text-[#D4D4D8]">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span className="text-[#B7C4D8] mt-[1px]" aria-hidden="true">
                —
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Technology Stack (Clean Unboxed Inline Typography) */}
        <div className="mt-5 pt-4 border-t border-white/[0.08] text-xs text-[#A1A1AA] leading-relaxed">
          {project.technologies.length > 0 ? (
            <p>
              {project.technologies.join(' · ')}
            </p>
          ) : (
            <p className="text-[#71717A]">
              {project.repoStatusNote ?? 'Technology stack configurable in projects.ts'}
            </p>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F5F7] hover:text-white transition-colors whitespace-nowrap"
              >
                <Github className="w-3.5 h-3.5 text-[#B7C4D8]" />
                <span>Source Code</span>
              </a>
            ) : (
              <span className="text-xs text-[#71717A] whitespace-nowrap">
                Repo Configurable
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B7C4D8] hover:text-white transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            ) : (
              <span className="text-xs text-[#71717A] whitespace-nowrap">
                Demo Coming Soon
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F5F7] hover:text-white transition-colors whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B7C4D8]" />
          </button>
        </div>
      </div>
    </motion.article>
  );
};
