import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GlassCard } from './GlassCard';
import { SectionHeading } from './SectionHeading';

export const About: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="About"
          title="A little about me."
          subtitle="Combining artificial intelligence foundations with practical full-stack software architecture."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <GlassCard padding="lg">
              <div className="space-y-5 text-[15px] sm:text-base text-[#D4D4D8] leading-[1.75]">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'text-[#F5F5F7] font-medium' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-[#08090C] bg-[#F5F5F7] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4" />
                  View My Resume
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-[#F5F5F7] border border-white/[0.14] hover:border-white/25 hover:bg-white/[0.05] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4 text-[#B7C4D8]" />
                  Download PDF
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* Four Glass Information Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROFILE.aboutHighlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <GlassCard interactive padding="md" className="h-full flex flex-col justify-between min-h-[132px]">
                  <span className="text-xs font-medium text-[#A1A1AA]">
                    {item.label}
                  </span>
                  <p className="mt-4 font-display text-lg sm:text-xl font-semibold text-[#F5F5F7] tracking-tight tabular-nums leading-snug">
                    {item.value}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Resume Preview Modal */}
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setResumeOpen(false)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl w-full max-w-4xl overflow-hidden bg-[#111318]/95 border-white/15"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.1]">
                <div>
                  <h3 id="resume-modal-title" className="font-display text-base font-semibold text-white">
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">{PROFILE.headline}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium text-[#08090C] bg-[#F5F5F7] hover:bg-white transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-[#F5F5F7] hover:bg-white/[0.08] transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Tab
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(false)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-[#A1A1AA] hover:text-white hover:bg-white/[0.08] transition-colors"
                    aria-label="Close resume preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="h-[72vh] bg-[#08090C]">
                <iframe
                  src={PROFILE.resumeUrl}
                  title="Madhavan K Resume PDF Preview"
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
