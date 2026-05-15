'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
  label: string;
}

export default function AnimatedCounter({ target, suffix = '+', duration = 2.5, label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated && numberRef.current) {
      setHasAnimated(true);
      animate(0, target, {
        duration,
        ease: [0.23, 1, 0.32, 1],
        onUpdate: (value) => {
          if (numberRef.current) {
            numberRef.current.textContent = Math.floor(value).toString();
          }
        },
      });
    }
  }, [isInView, hasAnimated, target, duration]);

  return (
    <div ref={ref} className="text-center group">
      <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2.5 tracking-tight">
        <span ref={numberRef} className="tabular-nums">0</span>
        <span className="text-[var(--crimson)] ml-0.5">{suffix}</span>
      </div>
      <div className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] font-medium leading-tight">{label}</div>
    </div>
  );
}
