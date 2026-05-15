'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Modern Websites', 'Animated Websites', 'Business Websites', 'Creative Portfolios', 'AI Generated Visuals'];

const projects = [
  {
    title: 'Noir Studios',
    category: 'Modern Websites',
    description: 'Premium dark-themed agency website',
    gradient: 'from-red-900/40 to-black',
  },
  {
    title: 'Velocity App',
    category: 'Animated Websites',
    description: 'High-performance animated SaaS platform',
    gradient: 'from-crimson/30 to-gray-900',
  },
  {
    title: 'Atlas Finance',
    category: 'Business Websites',
    description: 'Modern fintech corporate presence',
    gradient: 'from-gray-800 to-red-950/40',
  },
  {
    title: 'Prism Creative',
    category: 'Creative Portfolios',
    description: 'Award-winning creative portfolio',
    gradient: 'from-crimson-dark/40 to-black',
  },
  {
    title: 'Neural Canvas',
    category: 'AI Generated Visuals',
    description: 'AI-powered visual generation platform',
    gradient: 'from-purple-900/30 to-red-900/30',
  },
  {
    title: 'Echo Commerce',
    category: 'Modern Websites',
    description: 'Premium e-commerce experience',
    gradient: 'from-gray-900 to-crimson/20',
  },
  {
    title: 'Kinetic Labs',
    category: 'Animated Websites',
    description: 'Experimental animation showcase',
    gradient: 'from-red-800/30 to-black',
  },
  {
    title: 'Summit Corp',
    category: 'Business Websites',
    description: 'Enterprise corporate platform',
    gradient: 'from-black to-red-950/30',
  },
];

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-32 bg-black">
      {/* Ambient */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(220,20,60,0.05)_0%,_transparent_70%)]" />

      <div ref={ref} className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-crimson mb-4 inline-block">Our Work</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Featured <span className="text-crimson">Portfolio</span>
          </h2>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-xs uppercase tracking-[0.15em] border rounded-full transition-all duration-300 ${
                activeCategory === cat
                  ? 'border-crimson bg-crimson/10 text-crimson'
                  : 'border-white/10 text-[var(--text-muted)] hover:border-crimson/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer glow-border-hover"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-b ${project.gradient}`} />

                {/* Decorative elements */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <div className="w-32 h-32 border border-white/20 rounded-full" />
                  <div className="absolute w-20 h-20 border border-crimson/30 rounded-full" />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />

                {/* Cinematic blur on hover */}
                <div className="absolute inset-0 backdrop-blur-0 group-hover:backdrop-blur-[1px] transition-all duration-500" />

                {/* Red glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_center,_rgba(220,20,60,0.1)_0%,_transparent_70%)]" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  {/* Category badge */}
                  <span className="text-[10px] uppercase tracking-[0.2em] text-crimson mb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-1 transition-transform duration-300 group-hover:-translate-y-1">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    {project.description}
                  </p>

                  {/* View button */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <span className="text-xs uppercase tracking-[0.2em] text-crimson hover:text-crimson-light transition-colors">
                      View Project →
                    </span>
                  </div>
                </div>

                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-crimson transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
