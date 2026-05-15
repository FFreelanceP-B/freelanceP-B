'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Modern Websites', 'Animated Websites', 'Business Websites', 'Creative Portfolios', 'AI Generated Visuals'];

const projects = [
  {
    title: 'Noir Studios',
    category: 'Modern Websites',
    description: 'Premium dark-themed creative agency website with immersive animations',
    accent: '#ff003c',
    pattern: 'radial-gradient(circle at 30% 40%, rgba(255,0,60,0.2) 0%, transparent 60%)',
  },
  {
    title: 'Velocity App',
    category: 'Animated Websites',
    description: 'High-performance animated SaaS platform with dynamic transitions',
    accent: '#ff2d5f',
    pattern: 'radial-gradient(circle at 70% 30%, rgba(255,45,95,0.18) 0%, transparent 55%)',
  },
  {
    title: 'Atlas Finance',
    category: 'Business Websites',
    description: 'Modern fintech corporate presence with data-driven design',
    accent: '#a30028',
    pattern: 'radial-gradient(circle at 50% 60%, rgba(163,0,40,0.15) 0%, transparent 60%)',
  },
  {
    title: 'Prism Creative',
    category: 'Creative Portfolios',
    description: 'Award-winning creative portfolio with cinematic showcase',
    accent: '#ff003c',
    pattern: 'radial-gradient(circle at 40% 70%, rgba(255,0,60,0.15) 0%, transparent 50%)',
  },
  {
    title: 'Neural Canvas',
    category: 'AI Generated Visuals',
    description: 'AI-powered visual generation platform with neural rendering',
    accent: '#ff2d5f',
    pattern: 'radial-gradient(circle at 60% 40%, rgba(255,45,95,0.12) 0%, transparent 55%)',
  },
  {
    title: 'Echo Commerce',
    category: 'Modern Websites',
    description: 'Premium e-commerce experience with seamless user journeys',
    accent: '#a30028',
    pattern: 'radial-gradient(circle at 30% 50%, rgba(163,0,40,0.18) 0%, transparent 60%)',
  },
  {
    title: 'Kinetic Labs',
    category: 'Animated Websites',
    description: 'Experimental animation showcase pushing web boundaries',
    accent: '#ff003c',
    pattern: 'radial-gradient(circle at 70% 60%, rgba(255,0,60,0.15) 0%, transparent 50%)',
  },
  {
    title: 'Summit Corp',
    category: 'Business Websites',
    description: 'Enterprise corporate platform with executive presence',
    accent: '#ff2d5f',
    pattern: 'radial-gradient(circle at 50% 30%, rgba(255,45,95,0.12) 0%, transparent 55%)',
  },
];

function ParallaxCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer"
      style={{
        transform: `perspective(800px) rotateY(${mousePos.x * 0.3}deg) rotateX(${-mousePos.y * 0.3}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
    >
      {/* Background gradient with pattern */}
      <div className="absolute inset-0 bg-[#0c0c0c]" />
      <div className="absolute inset-0" style={{ background: project.pattern }} />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Decorative circle elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/[0.04] rounded-full transition-all duration-700 group-hover:w-48 group-hover:h-48 group-hover:border-[var(--crimson)]/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-white/[0.06] rounded-full transition-all duration-700 group-hover:w-24 group-hover:h-24" />

      {/* Project number */}
      <div className="absolute top-6 right-6 text-[10px] font-mono text-white/20 tracking-wider group-hover:text-[var(--crimson)]/40 transition-colors duration-300">
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-[radial-gradient(ellipse_at_center,_rgba(255,0,60,0.08)_0%,_transparent_70%)]" />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Content */}
      <div className="absolute inset-0 p-7 flex flex-col justify-end">
        {/* Category badge */}
        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--crimson)] mb-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-out">
          {project.category}
        </span>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2 transition-transform duration-400 group-hover:-translate-y-1">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[13px] text-[var(--text-muted)] leading-relaxed translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 delay-75">
          {project.description}
        </p>

        {/* View button */}
        <div className="mt-5 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 delay-100">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--crimson)] font-medium hover:text-[var(--crimson-light)] transition-colors">
            View Project
            <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[var(--crimson)] to-[var(--crimson-light)] transition-all duration-600 group-hover:w-full" />

      {/* Neon border on hover */}
      <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-[var(--crimson)]/20 transition-all duration-500" />
    </motion.div>
  );
}

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-32 bg-[#050505]">
      {/* Ambient */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(255,0,60,0.03)_0%,_transparent_70%)]" />

      <div ref={ref} className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--crimson)] font-medium">Our Work</span>
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Featured <span className="text-[var(--crimson)]">Portfolio</span>
          </h2>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 text-[11px] uppercase tracking-[0.15em] font-medium border rounded-full transition-all duration-400 ${
                activeCategory === cat
                  ? 'border-[var(--crimson)] bg-[var(--crimson)]/10 text-[var(--crimson)] shadow-[0_0_15px_rgba(255,0,60,0.15)]'
                  : 'border-white/[0.08] text-[var(--text-muted)] hover:border-[var(--crimson)]/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ParallaxCard key={project.title} project={project} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
