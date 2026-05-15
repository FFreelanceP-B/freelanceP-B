'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const testimonials = [
  {
    name: 'Alex Rivera',
    role: 'CEO, Nexus Technologies',
    quote: 'Working with Pranav and Basavraj was an incredible experience. They transformed our brand into a cinematic digital masterpiece. The attention to detail and animation quality exceeded every expectation.',
  },
  {
    name: 'Sarah Chen',
    role: 'Founder, Bloom Studio',
    quote: 'Their design work is on another level. The frame-to-video animations they created for our launch campaign were stunning. Pure cinematic excellence delivered on time and on budget.',
  },
  {
    name: 'Marcus Johnson',
    role: 'Creative Director, Pulse Media',
    quote: 'I\'ve worked with many designers, but none match the level of creativity and technical skill these two bring. Our website went from ordinary to extraordinary in just weeks.',
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Head, Velocity AI',
    quote: 'The premium feel of our new website has completely transformed how clients perceive our brand. The smooth animations and dark cinematic aesthetic are absolutely mesmerizing.',
  },
  {
    name: 'David Kim',
    role: 'Founder, Horizon Ventures',
    quote: 'From concept to deployment, the entire process was seamless. The final product exceeded our vision — it\'s not just a website, it\'s a digital experience that leaves people speechless.',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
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
      {/* Spotlight effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,_rgba(220,20,60,0.08)_0%,_transparent_70%)]" />

      <div ref={ref} className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-crimson mb-4 inline-block">Testimonials</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Client <span className="text-crimson">Stories</span>
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-xl p-8 md:p-12 text-center relative"
            >
              {/* Quote mark */}
              <div className="text-6xl text-crimson/20 font-serif absolute top-4 left-8">&ldquo;</div>

              {/* Quote */}
              <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed mb-8 relative z-10 italic">
                {testimonials[current].quote}
              </p>

              {/* Author */}
              <div>
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-crimson to-crimson-dark flex items-center justify-center text-white font-bold text-lg">
                  {testimonials[current].name[0]}
                </div>
                <h4 className="text-white font-semibold text-lg">{testimonials[current].name}</h4>
                <p className="text-crimson text-sm mt-1">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-crimson w-8'
                    : 'bg-white/20 hover:bg-white/40'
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
