import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Briefcase,
  Presentation,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/profile';
import { GlassCard } from './GlassCard';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<AchievementItem['icon'], React.FC<{ className?: string }>> = {
  trophy: Trophy,
  award: Award,
  users: Users,
  presentation: Presentation,
  sparkles: Sparkles,
  briefcase: Briefcase,
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Achievements & Leadership"
          title="Milestones and achievements."
          subtitle="Competitive programming recognition, industry certifications, and department leadership initiatives."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <GlassCard
                  interactive
                  padding="md"
                  className="h-full flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.09] text-[#B7C4D8] group-hover:text-white group-hover:border-white/20 transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                      {item.year && (
                        <span className="text-xs font-mono tabular-nums text-[#A1A1AA]">
                          {item.year}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F5F7] tracking-tight leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#B7C4D8] tabular-nums">
                      {item.subtitle}
                    </p>

                    <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                      {item.detail}
                    </p>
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
