'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
  label: string;
}

export default function AnimatedCounter({ target, suffix = '+', duration = 2, label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated && numberRef.current) {
      setHasAnimated(true);
      animate(0, target, {
        duration,
        ease: 'easeOut',
        onUpdate: (value) => {
          if (numberRef.current) {
            numberRef.current.textContent = Math.floor(value).toString();
          }
        },
      });
    }
  }, [isInView, hasAnimated, target, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-white mb-2">
        <span ref={numberRef}>0</span>
        <span className="text-crimson">{suffix}</span>
      </div>
      <div className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">{label}</div>
    </div>
  );
}
