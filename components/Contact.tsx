'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';

const socialLinks = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="3" />
        <path d="M7 11v6M7 7v.01M11 11v6m0-3a3 3 0 016 0v3" />
      </svg>
    ),
  },
  {
    name: 'Behance',
    href: '#',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7.5 11c1.38 0 2.5-1.12 2.5-2.5S8.88 6 7.5 6H3v5h4.5zM3 13v5h4.5c1.38 0 2.5-1.12 2.5-2.5S8.88 13 7.5 13H3zM15 6h5v1.5h-5zM17.5 9c-2.49 0-4.5 2.01-4.5 4.5s2.01 4.5 4.5 4.5c1.52 0 2.87-.76 3.69-1.92l-1.55-1.03c-.48.67-1.27 1.1-2.14 1.1-1.38 0-2.5-1.12-2.5-2.5h6.5c.02-.18.03-.36.03-.55A4.49 4.49 0 0017.5 9zm-2.47 3.5c.25-1.16 1.26-2 2.47-2s2.22.84 2.47 2h-4.94z" />
      </svg>
    ),
  },
  {
    name: 'Dribbble',
    href: '#',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72M19.13 5.09C15.22 9.14 10.93 11.75 2.01 12.36M21.75 12.56c-6.47-1.24-12.41-.27-18.38 5.29" />
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative py-32 bg-[#050505]">
      {/* Background particles */}
      <div className="absolute inset-0 opacity-40">
        <ParticleCanvas />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-[radial-gradient(ellipse,_rgba(255,0,60,0.04)_0%,_transparent_70%)]" />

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
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--crimson)] font-medium">Get In Touch</span>
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Let&apos;s Create <span className="text-[var(--crimson)]">Together</span>
          </h2>
          <p className="mt-5 text-[var(--text-muted)] max-w-lg mx-auto text-[15px] leading-relaxed">
            Ready to transform your vision into a cinematic digital experience?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 md:p-10 space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3 block font-medium">Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3 block font-medium">Email</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="your@email.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3 block font-medium">Project Type</label>
                  <select
                    className="form-input bg-transparent cursor-pointer"
                    value={formState.projectType}
                    onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                    style={{ color: formState.projectType ? 'var(--foreground)' : 'rgba(255,255,255,0.25)' }}
                  >
                    <option value="" style={{ background: '#0a0a0a' }}>Select project type</option>
                    <option value="website" style={{ background: '#0a0a0a' }}>Website Design</option>
                    <option value="landing" style={{ background: '#0a0a0a' }}>Landing Page</option>
                    <option value="uiux" style={{ background: '#0a0a0a' }}>UI/UX Design</option>
                    <option value="motion" style={{ background: '#0a0a0a' }}>Motion Graphics</option>
                    <option value="brand" style={{ background: '#0a0a0a' }}>Brand Identity</option>
                    <option value="other" style={{ background: '#0a0a0a' }}>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3 block font-medium">Budget</label>
                  <select
                    className="form-input bg-transparent cursor-pointer"
                    value={formState.budget}
                    onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                    style={{ color: formState.budget ? 'var(--foreground)' : 'rgba(255,255,255,0.25)' }}
                  >
                    <option value="" style={{ background: '#0a0a0a' }}>Select budget range</option>
                    <option value="1k-5k" style={{ background: '#0a0a0a' }}>$1,000 - $5,000</option>
                    <option value="5k-10k" style={{ background: '#0a0a0a' }}>$5,000 - $10,000</option>
                    <option value="10k-25k" style={{ background: '#0a0a0a' }}>$10,000 - $25,000</option>
                    <option value="25k+" style={{ background: '#0a0a0a' }}>$25,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-3 block font-medium">Message</label>
                <textarea
                  className="form-input resize-none"
                  rows={4}
                  placeholder="Tell us about your project..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  required
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-[var(--crimson)] text-white text-[13px] uppercase tracking-[0.2em] font-semibold relative overflow-hidden group transition-all duration-400 rounded-lg"
                style={{ animation: 'glow-pulse 4s ease-in-out infinite' }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {submitted ? (
                    <>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Message Sent
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--crimson-dark)] via-[var(--crimson-light)] to-[var(--crimson-dark)] bg-[length:200%_100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ animation: 'gradient-shift 3s ease infinite' }} />
              </motion.button>
            </form>
          </motion.div>

          {/* Info - Right side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col justify-center"
          >
            <div className="space-y-10">
              {/* Email */}
              <div className="group">
                <h3 className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3 font-medium">Email Us</h3>
                <a
                  href="mailto:hello@pranavbasavraj.com"
                  className="text-lg text-white hover:text-[var(--crimson)] transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <svg className="w-4 h-4 text-[var(--crimson)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  hello@pranavbasavraj.com
                </a>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3 font-medium">Based In</h3>
                <p className="text-lg text-white inline-flex items-center gap-2">
                  <svg className="w-4 h-4 text-[var(--crimson)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  India • Available Worldwide
                </p>
              </div>

              {/* Availability */}
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3 font-medium">Availability</h3>
                <div className="flex items-center gap-2.5">
                  <span className="relative w-2.5 h-2.5">
                    <span className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-40" />
                    <span className="relative block w-2.5 h-2.5 bg-green-500 rounded-full" />
                  </span>
                  <span className="text-lg text-white">Currently Available</span>
                </div>
              </div>

              {/* Divider */}
              <div className="animated-line-subtle" />

              {/* Social Links */}
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-5 font-medium">Follow Us</h3>
                <div className="flex gap-4">
                  {socialLinks.map((link) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      aria-label={link.name}
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--crimson)] transition-colors duration-300"
                    >
                      {link.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
