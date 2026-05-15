'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const socialLinks = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72M19.13 5.09C15.22 9.14 10.93 11.75 2.01 12.36M21.75 12.56c-6.47-1.24-12.41-.27-18.38 5.29" />
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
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
    <section id="contact" className="relative py-32 bg-black">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-[radial-gradient(ellipse,_rgba(220,20,60,0.05)_0%,_transparent_70%)]" />

      <div ref={ref} className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-crimson mb-4 inline-block">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Let&apos;s Create <span className="text-crimson">Together</span>
          </h2>
          <p className="mt-4 text-[var(--text-muted)] max-w-lg mx-auto">
            Ready to transform your vision into a cinematic digital experience?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 max-w-6xl mx-auto">
          {/* Form - Left side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass rounded-xl p-8 md:p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-2 block">Name</label>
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
                  <label className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-2 block">Email</label>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-2 block">Project Type</label>
                  <select
                    className="form-input bg-transparent cursor-pointer"
                    value={formState.projectType}
                    onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                    style={{ color: formState.projectType ? 'var(--foreground)' : 'var(--text-muted)' }}
                  >
                    <option value="" className="bg-black">Select project type</option>
                    <option value="website" className="bg-black">Website Design</option>
                    <option value="landing" className="bg-black">Landing Page</option>
                    <option value="uiux" className="bg-black">UI/UX Design</option>
                    <option value="motion" className="bg-black">Motion Graphics</option>
                    <option value="brand" className="bg-black">Brand Identity</option>
                    <option value="other" className="bg-black">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-2 block">Budget</label>
                  <select
                    className="form-input bg-transparent cursor-pointer"
                    value={formState.budget}
                    onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                    style={{ color: formState.budget ? 'var(--foreground)' : 'var(--text-muted)' }}
                  >
                    <option value="" className="bg-black">Select budget range</option>
                    <option value="1k-5k" className="bg-black">$1,000 - $5,000</option>
                    <option value="5k-10k" className="bg-black">$5,000 - $10,000</option>
                    <option value="10k-25k" className="bg-black">$10,000 - $25,000</option>
                    <option value="25k+" className="bg-black">$25,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-2 block">Message</label>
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
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-crimson text-white text-sm uppercase tracking-[0.2em] font-semibold relative overflow-hidden group transition-all duration-300"
                style={{ animation: 'glow-pulse 3s ease-in-out infinite' }}
              >
                <span className="relative z-10">
                  {submitted ? '✓ Message Sent' : 'Send Message'}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-crimson-dark via-crimson-light to-crimson-dark bg-[length:200%_100%] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ animation: 'gradient-shift 3s ease infinite' }} />
              </motion.button>
            </form>
          </motion.div>

          {/* Info - Right side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 flex flex-col justify-center"
          >
            <div className="space-y-10">
              {/* Email */}
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">Email Us</h3>
                <a
                  href="mailto:hello@pranavbasavraj.com"
                  className="text-lg text-white hover:text-crimson transition-colors duration-300"
                >
                  hello@pranavbasavraj.com
                </a>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">Based In</h3>
                <p className="text-lg text-white">India • Available Worldwide</p>
              </div>

              {/* Availability */}
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">Availability</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-lg text-white">Currently Available</span>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      aria-label={link.name}
                      className="w-11 h-11 rounded-full glass flex items-center justify-center text-[var(--text-secondary)] hover:text-crimson hover:scale-110 transition-all duration-300 glow-border-hover"
                    >
                      {link.icon}
                    </a>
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
