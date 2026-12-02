import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ExternalLink,
  Github,
  ImagePlus,
  RotateCcw,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [customScreenshots, setCustomScreenshots] = useState<Record<string, string>>({});
  const screenshotInputRef = useRef<HTMLInputElement | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleScreenshotUpload = (
    projectId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomScreenshots((prev) => ({
          ...prev,
          [projectId]: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const resetScreenshot = (projectId: string) => {
    setCustomScreenshots((prev) => {
      const next = { ...prev };
      delete next[projectId];
      return next;
    });
  };

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Things I've built."
              subtitle="A selection of applications, experiments, and solutions I've developed."
            />
          </div>

          {/* Interactive Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-white/[0.04] border border-white/[0.09] self-start lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#F5F5F7] text-[#08090C]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              customScreenshot={customScreenshots[project.id]}
              onSelect={setSelectedProject}
              index={index}
            />
          ))}
        </div>

        {/* Explore All Repositories CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-medium text-[#F5F5F7] glass-card glass-card-interactive whitespace-nowrap"
          >
            <Github className="w-4 h-4 text-[#B7C4D8]" />
            <span>Explore All Repositories</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#A1A1AA]" />
          </a>
        </div>
      </div>

      {/* Project Detail Modal with Screenshot Configurator */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#111318]/95 border-white/15"
            >
              {/* Modal Cover Preview + Screenshot Upload Bar */}
              <div className="relative aspect-[16/9] bg-[#08090C] border-b border-white/[0.1] overflow-hidden">
                {customScreenshots[selectedProject.id] || selectedProject.coverImage ? (
                  <img
                    src={customScreenshots[selectedProject.id] ?? selectedProject.coverImage}
                    alt={`${selectedProject.title} preview`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col justify-center items-center p-8 text-center bg-[radial-gradient(circle_at_center,rgba(183,196,216,0.12),#08090C_70%)]">
                    <span className="text-xs font-mono text-[#B7C4D8] tracking-wider">
                      {selectedProject.visualCode}
                    </span>
                    <p className="mt-2 font-display text-2xl font-semibold text-white">
                      {selectedProject.shortTitle}
                    </p>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#08090C]/85 via-transparent to-[#08090C]/40 pointer-events-none" />

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#08090C]/75 text-white hover:bg-[#08090C] border border-white/15 backdrop-blur-md transition-colors"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Screenshot Upload / Configurator Control */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#D4D4D8] bg-[#08090C]/70 px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-md">
                    {customScreenshots[selectedProject.id]
                      ? 'Custom screenshot preview active'
                      : 'Configure custom project screenshot'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => screenshotInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#08090C] bg-[#F5F5F7] hover:bg-white transition-colors"
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>Upload Screenshot</span>
                    </button>
                    {customScreenshots[selectedProject.id] && (
                      <button
                        type="button"
                        onClick={() => resetScreenshot(selectedProject.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-[#08090C]/80 hover:bg-[#08090C] border border-white/15 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    )}
                    <input
                      ref={screenshotInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleScreenshotUpload(selectedProject.id, e)}
                      className="sr-only"
                      aria-label={`Upload screenshot for ${selectedProject.shortTitle}`}
                    />
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                  <span className="text-[#B7C4D8] font-medium">
                    {selectedProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {selectedProject.liveUrl ? 'Live Deployment Verified' : 'Demo Coming Soon'}
                  </span>
                </div>

                <h3
                  id="project-detail-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-sm sm:text-[15px] text-[#D4D4D8] leading-relaxed">
                  {selectedProject.extendedOverview}
                </p>

                {/* Full Feature List */}
                <div className="mt-7 pt-6 border-t border-white/[0.08]">
                  <h4 className="font-display text-sm font-semibold text-[#F5F5F7] mb-3.5">
                    Key Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#A1A1AA]">
                    {selectedProject.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="text-[#B7C4D8]" aria-hidden="true">
                          —
                        </span>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Stack */}
                <div className="mt-7 pt-6 border-t border-white/[0.08]">
                  <h4 className="font-display text-sm font-semibold text-[#F5F5F7] mb-2.5">
                    Technologies
                  </h4>
                  {selectedProject.technologies.length > 0 ? (
                    <p className="text-sm text-[#B7C4D8] leading-relaxed">
                      {selectedProject.technologies.join(' · ')}
                    </p>
                  ) : (
                    <p className="text-sm text-[#A1A1AA]">
                      {selectedProject.repoStatusNote ??
                        'Configure verified technologies in src/data/projects.ts.'}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                  {selectedProject.repoUrl ? (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#08090C] bg-[#F5F5F7] hover:bg-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#A1A1AA] border border-white/10">
                      Repository URL configurable in src/data/projects.ts
                    </span>
                  )}

                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-[#F5F5F7] border border-white/15 hover:bg-white/[0.07] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-[#B7C4D8]" />
                      <span>Open Live Demo</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center px-4 py-2.5 rounded-xl text-xs font-medium text-[#71717A] border border-white/[0.08]">
                      Demo Coming Soon
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
