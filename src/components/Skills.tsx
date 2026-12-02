import React from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/skills';
import { GlassCard } from './GlassCard';
import { SectionHeading } from './SectionHeading';
import { TechLogo } from './TechLogo';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I work with."
          subtitle="A focused stack spanning full-stack engineering, software testing, databases, and applied machine learning."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: (idx % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <GlassCard interactive padding="md" className="h-full flex flex-col">
                <div className="pb-4 border-b border-white/[0.08]">
                  <h3 className="font-display text-base font-semibold text-[#F5F5F7] tracking-tight">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">
                    {category.summary}
                  </p>
                </div>

                <ul className="mt-4 space-y-2.5 flex-1">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-3 text-sm text-[#E4E4E7] group"
                    >
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.07] text-[#B7C4D8] group-hover:text-white group-hover:border-white/20 transition-colors shrink-0">
                        <TechLogo logoKey={skill.logoKey} className="w-3.5 h-3.5" />
                      </span>
                      <span className="leading-snug">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
