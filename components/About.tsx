'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="relative min-h-screen flex items-center py-32 bg-[#050505]">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(255,0,60,0.04)_0%,_transparent_70%)] -translate-y-1/2" />

      <div ref={ref} className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left - Radar / Abstract Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="relative aspect-square max-w-[480px] mx-auto lg:mx-0"
          >
            {/* Radar base circle */}
            <div className="absolute inset-[10%] rounded-full border border-white/[0.04]" />
            <div className="absolute inset-[22%] rounded-full border border-white/[0.06]" />
            <div className="absolute inset-[34%] rounded-full border border-[var(--crimson)]/[0.12]" />
            <div className="absolute inset-[46%] rounded-full border border-white/[0.04]" />

            {/* Crosshair lines */}
            <div className="absolute top-1/2 left-[10%] right-[10%] h-[1px] bg-white/[0.04]" />
            <div className="absolute left-1/2 top-[10%] bottom-[10%] w-[1px] bg-white/[0.04]" />

            {/* Radar sweep */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[10%] rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0deg, transparent 340deg, rgba(255,0,60,0.15) 355deg, rgba(255,0,60,0.3) 360deg)',
              }}
            />

            {/* Rotating outer ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[8%] rounded-full border border-dashed border-white/[0.06]"
            >
              {/* Dot on ring */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[var(--crimson)] rounded-full shadow-[0_0_10px_var(--crimson-glow)]" />
            </motion.div>

            {/* Rotating middle ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[22%] rounded-full border border-[var(--crimson)]/[0.15]"
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 bg-[var(--crimson-light)] rounded-full shadow-[0_0_8px_var(--crimson-glow)]" />
            </motion.div>

            {/* Pulse rings */}
            <motion.div
              animate={{ scale: [0.8, 1.3, 0.8], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-[42%] rounded-full border border-[var(--crimson)]/30"
            />
            <motion.div
              animate={{ scale: [0.9, 1.5, 0.9], opacity: [0.2, 0, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute inset-[42%] rounded-full border border-[var(--crimson)]/20"
            />

            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[var(--crimson)] rounded-full shadow-[0_0_20px_var(--crimson-glow),_0_0_40px_rgba(255,0,60,0.2)]" />

            {/* Floating glowing dots */}
            <motion.div
              animate={{ y: [-8, 8, -8], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-[25%] right-[20%] w-1.5 h-1.5 bg-[var(--crimson)] rounded-full shadow-[0_0_8px_var(--crimson-glow)]"
            />
            <motion.div
              animate={{ y: [6, -6, 6], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
              className="absolute bottom-[30%] left-[25%] w-1 h-1 bg-[var(--crimson-light)] rounded-full shadow-[0_0_6px_var(--crimson-glow)]"
            />
            <motion.div
              animate={{ x: [-5, 5, -5], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.8 }}
              className="absolute top-[60%] right-[30%] w-1 h-1 bg-white rounded-full shadow-[0_0_4px_white]"
            />

            {/* Corner brackets */}
            <div className="absolute top-[5%] left-[5%] w-6 h-6 border-t border-l border-[var(--crimson)]/30" />
            <div className="absolute top-[5%] right-[5%] w-6 h-6 border-t border-r border-[var(--crimson)]/30" />
            <div className="absolute bottom-[5%] left-[5%] w-6 h-6 border-b border-l border-[var(--crimson)]/30" />
            <div className="absolute bottom-[5%] right-[5%] w-6 h-6 border-b border-r border-[var(--crimson)]/30" />
          </motion.div>

          {/* Right - Text content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-[1px] bg-[var(--crimson)]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--crimson)] font-medium">About Us</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-[3.2rem] font-bold text-white mb-8 leading-[1.1]">
              Crafting <span className="text-[var(--crimson)]">Cinematic</span>
              <br />Digital Experiences
            </h2>

            <p className="text-[var(--text-secondary)] text-[15px] md:text-base leading-[1.8] mb-5">
              We create high-end websites, cinematic visuals, UI/UX systems, and animated digital experiences for brands, startups, and creators.
            </p>

            <p className="text-[var(--text-muted)] text-[14px] md:text-[15px] leading-[1.8] mb-14">
              Every pixel is intentional. Every animation is purposeful. We blend cutting-edge technology with cinematic storytelling to build websites that don&apos;t just exist — they mesmerize.
            </p>

            {/* Divider */}
            <div className="animated-line-subtle mb-14" />

            {/* Counters — perfectly aligned */}
            <div className="grid grid-cols-3 gap-6">
              <AnimatedCounter target={150} label="Projects Completed" />
              <AnimatedCounter target={80} label="Happy Clients" />
              <AnimatedCounter target={5} label="Years Experience" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
