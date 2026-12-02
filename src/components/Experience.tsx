import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';
import { GlassCard } from './GlassCard';
import { SectionHeading } from './SectionHeading';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Internship & Experience"
          title="Experience that shaped my journey."
          subtitle="Hands-on engineering internships across full-stack web applications and foundational machine learning."
        />

        <div className="relative">
          {/* Vertical architectural hairline timeline */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[19px] top-3 bottom-3 w-px bg-gradient-to-b from-white/25 via-white/12 to-transparent"
          />

          <div className="space-y-6 sm:space-y-8">
            {EXPERIENCES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative md:pl-14"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-0 top-7 w-10 h-10 rounded-2xl glass-card items-center justify-center text-[#B7C4D8]"
                >
                  <Briefcase className="w-4 h-4" />
                </div>

                <GlassCard interactive padding="lg">
                  {/* Top Metadata Line (clean unboxed typography) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/[0.08]">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F5F7] tracking-tight">
                        {item.role}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#A1A1AA]">
                        <span className="text-[#B7C4D8] font-medium">
                          {item.organization}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#71717A]" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs sm:text-sm font-mono tabular-nums text-[#A1A1AA] shrink-0">
                      {item.period}
                    </span>
                  </div>

                  {/* Project Callout Line (if present) */}
                  {item.project && (
                    <div className="mt-5 flex flex-wrap items-baseline gap-2 text-sm">
                      <span className="text-xs font-medium text-[#A1A1AA]">Project</span>
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                      <span className="font-medium text-[#F5F5F7]">{item.project}</span>
                    </div>
                  )}

                  <p className="mt-4 text-sm sm:text-[15px] text-[#D4D4D8] leading-relaxed max-w-3xl">
                    {item.description}
                  </p>

                  {/* Structured Contributions */}
                  <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-[#A1A1AA]">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="text-[#B7C4D8] mt-[1px]" aria-hidden="true">
                          —
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
