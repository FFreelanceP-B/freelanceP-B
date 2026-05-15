'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import SmokeEffect from './SmokeEffect';

const services = [
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: 'Website Design',
    desc: 'Custom, responsive websites built with precision and creative vision for maximum impact.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v16H4zM4 9h16M9 4v16" />
      </svg>
    ),
    title: 'Landing Pages',
    desc: 'High-converting landing pages designed to captivate visitors and drive conversions.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    title: 'UI/UX Design',
    desc: 'User-centered design systems that balance aesthetic beauty with intuitive usability.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="5,3 19,12 5,21" />
      </svg>
    ),
    title: 'Motion Graphics',
    desc: 'Cinematic motion design and animation that brings visual stories to life.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="8" height="8" rx="1" />
        <rect x="14" y="2" width="8" height="8" rx="1" />
        <rect x="2" y="14" width="8" height="8" rx="1" />
        <path d="M14 14h8v8h-8z" strokeDasharray="4 2" />
      </svg>
    ),
    title: 'Frame-to-Video',
    desc: 'Transforming static frames into fluid cinematic animated sequences.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Brand Identity',
    desc: 'Distinctive brand systems that establish memorable and lasting recognition.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
        <path d="M16 7V5a4 4 0 00-8 0v2" />
      </svg>
    ),
    title: 'Portfolio Websites',
    desc: 'Showcase your work with stunning premium portfolio presentations.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Startup Websites',
    desc: 'Fast, modern, and powerful web solutions built for ambitious startups.',
  },
];

function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState({ transform: 'perspective(800px) rotateX(0deg) rotateY(0deg)' });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    setTiltStyle({ transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)` });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTiltStyle({ transform: 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)' });
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-300 ease-out ${className}`}
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="services" className="relative py-32 bg-[var(--obsidian)]">
      {/* Smoke background */}
      <SmokeEffect />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse,_rgba(255,0,60,0.04)_0%,_transparent_70%)]" />

      <div ref={ref} className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--crimson)] font-medium">What We Do</span>
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Our <span className="text-[var(--crimson)]">Services</span>
          </h2>
          <p className="mt-5 text-[var(--text-muted)] max-w-lg mx-auto text-[15px] leading-relaxed">
            Premium digital solutions crafted with cinematic precision and creative excellence
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
            >
              <TiltCard className="h-full">
                <div className="group relative glass-card rounded-xl p-8 h-full cursor-pointer">
                  {/* Icon with glow */}
                  <div className="relative text-[var(--crimson)] mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-[var(--crimson)]/[0.08] group-hover:bg-[var(--crimson)]/[0.15] transition-all duration-500">
                    <div className="transition-transform duration-500 group-hover:scale-110">
                      {service.icon}
                    </div>
                    {/* Icon glow */}
                    <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_20px_rgba(255,0,60,0.2)]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-[15px] font-semibold text-white mb-3 group-hover:text-[var(--crimson)] transition-colors duration-300 tracking-wide">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.7] group-hover:text-[var(--text-secondary)] transition-colors duration-300">
                    {service.desc}
                  </p>

                  {/* Bottom glow line on hover */}
                  <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[var(--crimson)] to-[var(--crimson-light)] transition-all duration-600 group-hover:w-full rounded-b-xl" />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
