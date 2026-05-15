'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative min-h-screen flex items-center py-32 bg-black">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(220,20,60,0.06)_0%,_transparent_70%)] -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[radial-gradient(circle,_rgba(220,20,60,0.04)_0%,_transparent_70%)]" />

      <div ref={ref} className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Abstract visuals */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative aspect-square max-w-[500px] mx-auto lg:mx-0"
          >
            {/* Animated shapes */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[85%] h-[85%] border border-white/5 rounded-full"
              />
              {/* Middle ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[65%] h-[65%] border border-crimson/20 rounded-full"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-crimson rounded-full" />
              </motion.div>
              {/* Inner ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[45%] h-[45%] border border-white/10 rounded-full"
              >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 bg-crimson-light rounded-full" />
              </motion.div>

              {/* Center glow */}
              <div className="w-[30%] h-[30%] rounded-full bg-[radial-gradient(circle,_rgba(220,20,60,0.2)_0%,_transparent_70%)]" />

              {/* Floating gradient blobs */}
              <motion.div
                animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[15%] left-[15%] w-24 h-24 bg-crimson/10 rounded-full blur-2xl"
              />
              <motion.div
                animate={{ y: [15, -15, 15], x: [10, -10, 10] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-[20%] right-[15%] w-32 h-32 bg-crimson-dark/15 rounded-full blur-3xl"
              />
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-16 h-[1px] bg-gradient-to-r from-crimson to-transparent" />
            <div className="absolute top-0 left-0 h-16 w-[1px] bg-gradient-to-b from-crimson to-transparent" />
            <div className="absolute bottom-0 right-0 w-16 h-[1px] bg-gradient-to-l from-crimson to-transparent" />
            <div className="absolute bottom-0 right-0 h-16 w-[1px] bg-gradient-to-t from-crimson to-transparent" />
          </motion.div>

          {/* Right - Text content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          >
            {/* Section label */}
            <span className="text-xs uppercase tracking-[0.3em] text-crimson mb-4 inline-block">About Us</span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
              Crafting <span className="text-crimson">Cinematic</span>
              <br />Digital Experiences
            </h2>

            <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mb-6">
              We create high-end websites, cinematic visuals, UI/UX systems, and animated digital experiences for brands, startups, and creators.
            </p>

            <p className="text-[var(--text-muted)] text-sm md:text-base leading-relaxed mb-12">
              Every pixel is intentional. Every animation is purposeful. We blend cutting-edge technology with cinematic storytelling to build websites that don&apos;t just exist — they mesmerize.
            </p>

            {/* Divider */}
            <div className="animated-line mb-12" />

            {/* Counters */}
            <div className="grid grid-cols-3 gap-8">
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
