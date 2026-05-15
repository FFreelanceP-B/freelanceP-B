'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <footer ref={ref} className="relative py-16 bg-black">
      {/* Animated red line */}
      <div className="animated-line" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="container-custom pt-12"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left - Brand */}
          <div className="text-center md:text-left">
            <span className="text-xl font-bold tracking-wider text-white">
              P<span className="text-crimson">&</span>B
            </span>
            <p className="text-[var(--text-muted)] text-sm mt-2">
              Cinematic Digital Experiences
            </p>
          </div>

          {/* Center - Copyright */}
          <div className="text-center">
            <p className="text-sm text-[var(--text-muted)]">
              Designed by{' '}
              <span className="text-white">Pranav</span>
              {' '}&{' '}
              <span className="text-white">Basavraj</span>
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>

          {/* Right - Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-crimson transition-colors duration-300 flex items-center gap-2 group"
          >
            Back to top
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-1">↑</span>
          </button>
        </div>
      </motion.div>
    </footer>
  );
}
