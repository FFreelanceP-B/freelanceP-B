'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const testimonials = [
  {
    name: 'Alex Rivera',
    role: 'CEO, Nexus Technologies',
    quote: 'Working with Pranav and Basavraj was an incredible experience. They transformed our brand into a cinematic digital masterpiece. The attention to detail and animation quality exceeded every expectation.',
    initials: 'AR',
    color: 'from-red-600 to-red-900',
  },
  {
    name: 'Sarah Chen',
    role: 'Founder, Bloom Studio',
    quote: 'Their design work is on another level. The frame-to-video animations they created for our launch campaign were stunning. Pure cinematic excellence delivered on time and on budget.',
    initials: 'SC',
    color: 'from-pink-600 to-red-800',
  },
  {
    name: 'Marcus Johnson',
    role: 'Creative Director, Pulse Media',
    quote: 'I\'ve worked with many designers, but none match the level of creativity and technical skill these two bring. Our website went from ordinary to extraordinary in just weeks.',
    initials: 'MJ',
    color: 'from-red-700 to-rose-900',
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Head, Velocity AI',
    quote: 'The premium feel of our new website has completely transformed how clients perceive our brand. The smooth animations and dark cinematic aesthetic are absolutely mesmerizing.',
    initials: 'PS',
    color: 'from-rose-600 to-red-800',
  },
  {
    name: 'David Kim',
    role: 'Founder, Horizon Ventures',
    quote: 'From concept to deployment, the entire process was seamless. The final product exceeded our vision — it\'s not just a website, it\'s a digital experience that leaves people speechless.',
    initials: 'DK',
    color: 'from-red-500 to-red-900',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, []);

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startAutoPlay]);

  const goTo = (index: number) => {
    setCurrent(index);
    startAutoPlay();
  };

  return (
    <section className="relative py-32 bg-[var(--obsidian)]">
      {/* Spotlight effect — cinematic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse,_rgba(255,0,60,0.06)_0%,_transparent_60%)]" />

      <div ref={ref} className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--crimson)] font-medium">Testimonials</span>
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Client <span className="text-[var(--crimson)]">Stories</span>
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="glass-card rounded-2xl p-10 md:p-14 text-center relative"
            >
              {/* Animated quote icon */}
              <motion.div
                animate={{ y: [-3, 3, -3], opacity: [0.15, 0.25, 0.15] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="text-7xl text-[var(--crimson)] font-serif absolute top-6 left-10 select-none"
              >
                &ldquo;
              </motion.div>

              {/* Quote */}
              <p className="text-[16px] md:text-lg text-[var(--text-secondary)] leading-[1.8] mb-10 relative z-10 max-w-2xl mx-auto">
                {testimonials[current].quote}
              </p>

              {/* Divider */}
              <div className="w-12 h-[1px] bg-[var(--crimson)]/30 mx-auto mb-8" />

              {/* Author with profile circle */}
              <div className="flex items-center justify-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center text-white font-bold text-lg shadow-[0_0_20px_rgba(255,0,60,0.2)]`}>
                  {testimonials[current].initials}
                </div>
                <div className="text-left">
                  <h4 className="text-white font-semibold text-base">{testimonials[current].name}</h4>
                  <p className="text-[var(--crimson)] text-[13px] mt-0.5">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-400 ${
                  i === current
                    ? 'bg-[var(--crimson)] w-8 shadow-[0_0_10px_rgba(255,0,60,0.3)]'
                    : 'bg-white/15 w-2 hover:bg-white/30'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
