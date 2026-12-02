import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Upload,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const CORE_ORBIT_STACK = ['React', 'Java · Spring Boot', 'Python · FastAPI', 'AI & ML'];

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const [localPhotoAvailable, setLocalPhotoAvailable] = useState<boolean>(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const displayedPhoto = customPhoto ?? (localPhotoAvailable ? PROFILE.localProfilePhotoPath : null);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle monochrome ambient studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(183,196,216,0.11)_0%,rgba(8,9,12,0)_70%)] blur-2xl" />
        <div className="absolute bottom-0 right-0 w-[620px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.045)_0%,rgba(8,9,12,0)_72%)] blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium text-[#B7C4D8] tracking-wide mb-4"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]"
            >
              {PROFILE.name}
            </motion.h1>

            {/* Animated Role Headline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 h-9 sm:h-10 flex items-center overflow-hidden"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xl sm:text-2xl font-medium text-[#B7C4D8] tracking-tight"
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-lg sm:text-xl font-medium text-[#F5F5F7]/90 max-w-xl leading-snug"
            >
              &ldquo;{PROFILE.tagline}&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-base text-[#A1A1AA] max-w-xl leading-relaxed"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#08090C] bg-[#F5F5F7] hover:bg-white transition-all duration-150 whitespace-nowrap shrink-0"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-[#F5F5F7] glass-card glass-card-interactive whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-[#B7C4D8]" />
                Download Resume
              </a>
            </motion.div>

            {/* Secondary Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="mt-8 pt-7 border-t border-white/[0.08] flex flex-wrap items-center gap-6"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors"
                aria-label="GitHub profile"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors"
                aria-label="Send email to Madhavan K"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right-Side Glass Profile Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between h-full min-h-[420px] sm:min-h-[470px] overflow-hidden">
              {/* Top Quiet Availability Line (no decorative pulsing dots) */}
              <div className="relative z-10 flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <span className="text-xs font-medium text-[#B7C4D8]">
                  {PROFILE.availability}
                </span>
                <span className="text-xs text-[#A1A1AA] font-mono tabular-nums shrink-0">
                  B.Tech &rsquo;27
                </span>
              </div>

              {/* Centerpiece: Abstract 3D Smoked Glass Artwork + Configurable Local Profile Portrait */}
              <div className="relative my-5 flex-1 flex items-center justify-center">
                {/* Subtle slow rotating orbital hairline ring */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-white/[0.08]"
                />
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border border-dashed border-[#B7C4D8]/15"
                />

                {/* Backdrop 3D Glass Sculpture */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border border-white/[0.12] bg-[#111318] shadow-2xl">
                  <img
                    src={PROFILE.heroArtwork}
                    alt="Abstract brushed titanium and translucent optical glass orbital sculpture"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />

                  {/* Configurable Local Profile Photo Overlay (loads /public/profile-photo.jpg or local preview) */}
                  {displayedPhoto && (
                    <img
                      src={displayedPhoto}
                      alt="Madhavan K portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setLocalPhotoAvailable(false)}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}

                  {/* Measured bottom contrast scrim + Monogram / Photo Config Control */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090C]/90 via-[#08090C]/45 to-transparent p-3.5 flex items-end justify-between">
                    <div>
                      <p className="font-display text-sm font-semibold text-white leading-tight">
                        {PROFILE.name}
                      </p>
                      <p className="text-[11px] text-[#A1A1AA]">
                        {PROFILE.location}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-[#F5F5F7] bg-white/[0.1] hover:bg-white/[0.18] border border-white/[0.14] backdrop-blur-md transition-colors"
                      title="Preview your local portrait image (or place public/profile-photo.jpg)"
                    >
                      <Upload className="w-3 h-3" />
                      <span>{customPhoto ? 'Change' : 'Photo'}</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                      aria-label="Upload local profile portrait preview"
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Engineering Focus Strip (clean unboxed typographic metadata) */}
              <div className="relative z-10 pt-4 border-t border-white/[0.08]">
                <p className="text-[11px] text-[#A1A1AA] mb-2">Core Engineering Focus</p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#F5F5F7]">
                  {CORE_ORBIT_STACK.map((item, idx) => (
                    <React.Fragment key={item}>
                      <span>{item}</span>
                      {idx < CORE_ORBIT_STACK.length - 1 && (
                        <span className="text-white/25" aria-hidden="true">
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-14 sm:mt-16 flex justify-center"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex flex-col items-center gap-2 text-xs text-[#A1A1AA] hover:text-white transition-colors"
            aria-label="Scroll to About section"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4 text-[#B7C4D8]" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
