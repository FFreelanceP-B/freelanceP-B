'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Showreel', href: '#showreel' },
  { name: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      // Track active section
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
          scrolled
            ? 'glass-strong py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            className="relative group flex items-center"
          >
            <span className="text-2xl font-bold tracking-[0.1em] text-white transition-all duration-300 group-hover:text-glow-subtle">
              P<span className="text-[var(--crimson)]">&</span>B
            </span>
          </a>

          {/* Desktop Nav — centered */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`relative text-[13px] uppercase tracking-[0.18em] font-medium transition-colors duration-300 group ${
                  activeSection === link.href.slice(1)
                    ? 'text-white'
                    : 'text-[var(--text-muted)] hover:text-white'
                }`}
              >
                {link.name}
                {/* Hover underline */}
                <span className={`absolute -bottom-1.5 left-0 h-[1.5px] bg-[var(--crimson)] transition-all duration-400 ease-out ${
                  activeSection === link.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </a>
            ))}
          </div>

          {/* Hire Us CTA */}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
            className="hidden md:inline-flex items-center px-7 py-2.5 border border-[var(--crimson)] text-[var(--crimson)] text-[12px] uppercase tracking-[0.18em] font-semibold hover:bg-[var(--crimson)] hover:text-white transition-all duration-400 glow-border-hover"
          >
            Hire Us
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-7 h-5 flex flex-col justify-between z-50"
            aria-label="Toggle Menu"
          >
            <span className={`w-full h-[1.5px] bg-white transition-all duration-300 origin-left ${mobileOpen ? 'rotate-45 w-[28px]' : ''}`} />
            <span className={`w-full h-[1.5px] bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0 translate-x-4' : ''}`} />
            <span className={`w-full h-[1.5px] bg-white transition-all duration-300 origin-left ${mobileOpen ? '-rotate-45 w-[28px]' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 30px)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 40px) 30px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 30px)' }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {/* Red ambient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[radial-gradient(circle,_rgba(255,0,60,0.08)_0%,_transparent_70%)]" />

            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
                className="text-3xl uppercase tracking-[0.25em] text-white hover:text-[var(--crimson)] transition-colors duration-300 font-light"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + navLinks.length * 0.08 }}
              className="mt-6 px-10 py-4 border border-[var(--crimson)] text-[var(--crimson)] text-sm uppercase tracking-[0.2em] hover:bg-[var(--crimson)] hover:text-white transition-all duration-300"
            >
              Hire Us
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
