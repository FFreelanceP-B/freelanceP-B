'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';
import ScrollFrameCanvas from './ScrollFrameCanvas';
import SmokeEffect from './SmokeEffect';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Scroll-driven frame background */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        <ScrollFrameCanvas
          frameCount={60}
          framePath="/frames/frame-"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
        {/* Red ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,20,60,0.15)_0%,_transparent_70%)]" />
      </motion.div>

      {/* Smoke effects */}
      <SmokeEffect />

      {/* Particle overlay */}
      <ParticleCanvas />

      {/* Dramatic vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(0,0,0,0.8)_100%)]" style={{ zIndex: 2 }} />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6"
        style={{ opacity, y }}
      >
        {/* Subtitle above */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mb-6"
        >
          <span className="text-xs md:text-sm uppercase tracking-[0.4em] text-crimson font-light">
            ✦ Creative Digital Studio ✦
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.0, ease: 'easeOut' }}
          className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold uppercase tracking-[0.1em] text-white text-glow leading-[0.95]"
        >
          Pranav <span className="text-crimson">&</span>
          <br />
          Basavraj
        </motion.h1>

        {/* Role */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-6 text-sm md:text-base uppercase tracking-[0.3em] text-[var(--text-secondary)] font-light"
        >
          Freelance Web Designers
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.8 }}
          className="mt-4 text-base md:text-lg text-[var(--text-muted)] max-w-xl mx-auto font-light italic"
        >
          &ldquo;Transforming Ideas Into Cinematic Digital Experiences&rdquo;
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => handleNavClick('#portfolio')}
            className="px-8 py-3.5 bg-crimson text-white text-sm uppercase tracking-[0.2em] hover:bg-crimson-light transition-all duration-300 glow-border-hover min-w-[200px]"
          >
            View Portfolio
          </button>
          <button
            onClick={() => handleNavClick('#contact')}
            className="px-8 py-3.5 border border-white/20 text-white text-sm uppercase tracking-[0.2em] hover:border-crimson hover:text-crimson transition-all duration-300 min-w-[200px]"
          >
            Hire Us
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-muted)]">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-crimson to-transparent" style={{ animation: 'scroll-bounce 2s ease-in-out infinite' }} />
      </motion.div>
    </section>
  );
}
