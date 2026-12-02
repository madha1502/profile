import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useGitHubProfile } from '../hooks/useGitHubProfile';
import { GlassCard } from './GlassCard';
import { SectionHeading } from './SectionHeading';

export const Profiles: React.FC = () => {
  const { profile, loading } = useGitHubProfile();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard permissions are restricted
      setCopied(false);
    }
  };

  return (
    <section id="profiles" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Professional Profiles"
          title="Connect across platforms."
          subtitle="Explore public source repositories, professional updates, or reach out directly."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* GitHub Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <GlassCard
              interactive
              padding="md"
              className="h-full flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {profile.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt={`${profile.name} GitHub avatar`}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-xl object-cover border border-white/[0.14]"
                      />
                    ) : (
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.1] text-[#B7C4D8]">
                        <Github className="w-4 h-4" />
                      </span>
                    )}
                    <div>
                      <p className="font-display text-base font-semibold text-[#F5F5F7]">
                        GitHub
                      </p>
                      <p className="text-xs font-mono text-[#A1A1AA]">
                        @{profile.login}
                      </p>
                    </div>
                  </div>
                  <Github className="w-4 h-4 text-[#71717A] group-hover:text-[#B7C4D8] transition-colors" />
                </div>

                <p className="mt-5 text-sm text-[#A1A1AA] leading-relaxed">
                  {profile.bio ??
                    'Open-source repositories covering full-stack web apps, real-time messaging, and applied machine learning.'}
                </p>

                {!loading && profile.loadedFromApi && profile.publicRepos !== null && (
                  <p className="mt-3 text-xs text-[#B7C4D8] font-mono tabular-nums">
                    {profile.publicRepos} public repositories
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08]">
                <a
                  href={profile.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-sm font-medium text-[#F5F5F7] hover:text-white transition-colors"
                >
                  <span>Visit GitHub Profile</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7C4D8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* LinkedIn Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <GlassCard
              interactive
              padding="md"
              className="h-full flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.1] text-[#B7C4D8]">
                      <Linkedin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-[#F5F5F7]">
                        LinkedIn
                      </p>
                      <p className="text-xs font-mono text-[#A1A1AA]">
                        {PROFILE.linkedinHandle}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-sm text-[#A1A1AA] leading-relaxed">
                  Connect for software engineering internships, technical collaborations,
                  project discussions, and academic milestones.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08]">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-sm font-medium text-[#F5F5F7] hover:text-white transition-colors"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7C4D8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* Direct Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <GlassCard
              interactive
              padding="md"
              className="h-full flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.1] text-[#B7C4D8]">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-[#F5F5F7]">
                        Email
                      </p>
                      <p className="text-xs font-mono text-[#A1A1AA] truncate max-w-[200px]">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-sm text-[#A1A1AA] leading-relaxed">
                  Prefer direct email? Reach out for engineering roles, freelance builds, or
                  technical inquiries.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Send Email</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B7C4D8]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#D4D4D8] hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] transition-colors whitespace-nowrap"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#B7C4D8]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#B7C4D8]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
