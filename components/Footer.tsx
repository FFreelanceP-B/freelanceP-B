'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <footer ref={ref} className="relative py-16 bg-[#050505]">
      {/* Animated red line */}
      <div className="animated-line" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="container-custom pt-12"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left - Brand */}
          <div className="text-center md:text-left">
            <span className="text-2xl font-bold tracking-[0.1em] text-white">
              P<span className="text-[var(--crimson)]">&</span>B
            </span>
            <p className="text-[var(--text-muted)] text-[13px] mt-2 tracking-wide">
              Cinematic Digital Experiences
            </p>
          </div>

          {/* Center - Copyright */}
          <div className="text-center">
            <p className="text-[13px] text-[var(--text-muted)]">
              Designed by{' '}
              <span className="text-white font-medium">Pranav</span>
              {' '}<span className="text-[var(--crimson)]">&</span>{' '}
              <span className="text-white font-medium">Basavraj</span>
            </p>
            <p className="text-[11px] text-[var(--text-muted)] mt-1.5 tracking-wide">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>

          {/* Right - Back to top */}
          <motion.button
            whileHover={{ y: -3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--crimson)] transition-colors duration-300 flex items-center gap-2.5 group"
          >
            Back to top
            <span className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[var(--crimson)]/30 transition-all duration-300">
              <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            </span>
          </motion.button>
        </div>
      </motion.div>
    </footer>
  );
}
