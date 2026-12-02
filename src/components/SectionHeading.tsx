import React from 'react';
import { motion } from 'motion/react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col max-w-2xl mb-12 sm:mb-14 ${alignment}`}
    >
      <span className="text-sm font-medium text-[#B7C4D8] tracking-wide mb-3">
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-[1.0625rem] text-[#A1A1AA] leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
