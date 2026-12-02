import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/experience';
import { GlassCard } from './GlassCard';
import { SectionHeading } from './SectionHeading';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation."
          subtitle="Structured academic progression in artificial intelligence, data science, and engineering fundamentals."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EDUCATION.map((item, idx) => {
            const isPrimary = idx === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <GlassCard
                  interactive
                  padding="md"
                  className={`h-full flex flex-col justify-between ${
                    isPrimary ? 'border-white/[0.18]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                      <div className="inline-flex items-center gap-2 text-xs text-[#A1A1AA]">
                        <GraduationCap className="w-4 h-4 text-[#B7C4D8]" />
                        <span className="font-mono tabular-nums">{item.period}</span>
                      </div>
                      <span className="text-xs font-medium text-[#B7C4D8]">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg sm:text-xl font-semibold text-[#F5F5F7] tracking-tight leading-snug">
                      {item.degree}
                    </h3>

                    <p className="mt-2 text-sm text-[#B7C4D8] font-medium">
                      {item.institution}
                    </p>

                    <p className="mt-3.5 text-sm text-[#A1A1AA] leading-relaxed">
                      {item.details}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                    <span className="text-xs text-[#A1A1AA]">Academic Standing</span>
                    <span className="font-display text-base font-semibold text-white tabular-nums">
                      {item.grade}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
