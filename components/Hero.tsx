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

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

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
      {/* Scroll-driven frame background — REDUCED overlay */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        <ScrollFrameCanvas
          frameCount={60}
          framePath="/frames/frame-"
        />
        {/* Lighter overlay — let the frames show through */}
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      {/* Red spotlight glow behind title */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse,_rgba(255,0,60,0.12)_0%,_transparent_60%)]" style={{ zIndex: 2 }} />

      {/* Smoke effects */}
      <SmokeEffect />

      {/* Particle overlay */}
      <ParticleCanvas />

      {/* Softer vignette — not too dark */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(5,5,5,0.7)_100%)]" style={{ zIndex: 2 }} />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ opacity, y }}
      >
        {/* Decorative top line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 60 }}
          transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
          className="h-[1px] bg-[var(--crimson)] mx-auto mb-8"
        />

        {/* Subtitle above */}
        <motion.div
          initial={{ opacity: 0, y: 15, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-8"
        >
          <span className="text-[11px] md:text-xs uppercase tracking-[0.5em] text-[var(--crimson)] font-medium">
            ✦ Creative Digital Studio ✦
          </span>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 50, filter: 'blur(15px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 1.0, ease: [0.23, 1, 0.32, 1] }}
          className="text-[3.5rem] md:text-[5.5rem] lg:text-[7rem] xl:text-[8.5rem] font-bold uppercase tracking-[0.04em] text-white text-glow leading-[0.9]"
        >
          Pranav <span className="text-[var(--crimson)]">&amp;</span>
          <br />
          Basavraj
        </motion.h1>

        {/* Role */}
        <motion.h2
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-8 text-[13px] md:text-[15px] uppercase tracking-[0.35em] text-[var(--text-secondary)] font-light"
        >
          Freelance Web Designers
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.9 }}
          className="mt-5 text-base md:text-lg text-[var(--text-muted)] max-w-2xl mx-auto font-light leading-relaxed"
        >
          &ldquo;Transforming Ideas Into Cinematic Digital Experiences&rdquo;
        </motion.p>

        {/* CTA Buttons — bigger and better spaced */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <button
            onClick={() => handleNavClick('#portfolio')}
            className="btn-primary min-w-[220px]"
          >
            <span>View Portfolio</span>
          </button>
          <button
            onClick={() => handleNavClick('#contact')}
            className="btn-secondary min-w-[220px]"
          >
            Hire Us
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--text-muted)] font-light">Scroll</span>
        <div className="w-5 h-8 border border-white/15 rounded-full flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 bg-[var(--crimson)] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
