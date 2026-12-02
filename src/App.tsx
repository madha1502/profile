/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Profiles } from './components/Profiles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 560);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setPointer({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090C] text-[#F5F5F7] selection:bg-[#B7C4D8]/25 selection:text-white">
        {/* Subtle pointer-responsive studio sheen (compositor-friendly radial light) */}
        {pointer && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 hidden lg:block transition-opacity duration-300"
            style={{
              background: `radial-gradient(560px circle at ${pointer.x}px ${pointer.y}px, rgba(183, 196, 216, 0.055), transparent 65%)`,
            }}
          />
        )}

        {/* Skip-to-content accessibility link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-white focus:text-[#08090C] focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <div className="max-w-6xl mx-auto px-4 sm:px-6" aria-hidden="true">
            <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
          </div>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Achievements />
          <Certifications />
          <Profiles />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>

        {/* Subtle Floating Back-to-Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-2xl glass-nav text-[#F5F5F7] hover:text-white hover:border-white/25 transition-colors"
            >
              <ArrowUp className="w-4 h-4 text-[#B7C4D8]" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
