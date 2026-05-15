'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import SmokeEffect from './SmokeEffect';

export default function FrameToVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: '-50px' });
  const [currentFrame, setCurrentFrame] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const animFrameRef = useRef<number>(0);
  const frameCount = 60;

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width - img.width * scale) / 2;
    const y = (canvas.height - img.height * scale) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 1920;
    canvas.height = 1080;

    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/frames/frame-${String(i).padStart(3, '0')}.jpg`;
      images.push(img);
    }
    imagesRef.current = images;

    let frame = 0;
    let lastTime = 0;
    const fps = 14;
    const interval = 1000 / fps;

    const autoPlay = (time: number) => {
      if (isInView && time - lastTime >= interval) {
        lastTime = time;
        drawFrame(frame);
        setCurrentFrame(frame);
        frame = (frame + 1) % frameCount;
      }
      animFrameRef.current = requestAnimationFrame(autoPlay);
    };

    animFrameRef.current = requestAnimationFrame(autoPlay);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isInView, drawFrame]);

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] py-32"
    >
      {/* Canvas background — MORE VISIBLE */}
      <div className="absolute inset-0">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
          style={{ opacity: 0.55 }}
        />
        {/* Lighter overlay — let silhouette show through */}
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Smoke */}
      <SmokeEffect />

      {/* Red neon ambient — stronger */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,0,60,0.1)_0%,_transparent_55%)]" />

      {/* Animated lightning flashes */}
      <motion.div
        animate={{ opacity: [0, 0, 0.08, 0, 0, 0, 0.05, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 bg-white pointer-events-none"
      />

      {/* Content */}
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[var(--crimson)] font-medium">Our Signature Process</span>
            <div className="w-8 h-[1px] bg-[var(--crimson)]" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-7 text-glow leading-tight">
            Turning Static Frames
            <br />
            <span className="text-[var(--crimson)]">Into Living Visual Stories</span>
          </h2>

          <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-[15px] md:text-base leading-relaxed mb-14">
            Our proprietary frame-to-video pipeline transforms individual frames into fluid, cinematic animations with smooth interpolation, motion blur, and dramatic transitions.
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-16 mb-14">
            <div className="text-center">
              <div className="text-4xl font-bold text-white" style={{ animation: 'flicker 4s ease-in-out infinite' }}>{currentFrame + 1}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mt-2 font-medium">Current Frame</div>
            </div>
            <div className="w-[1px] h-14 bg-white/[0.08]" />
            <div className="text-center">
              <div className="text-4xl font-bold text-[var(--crimson)]">{frameCount}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mt-2 font-medium">Total Frames</div>
            </div>
            <div className="w-[1px] h-14 bg-white/[0.08]" />
            <div className="text-center">
              <div className="text-4xl font-bold text-white">14</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mt-2 font-medium">FPS Output</div>
            </div>
          </div>

          {/* Timeline progress */}
          <div className="max-w-3xl mx-auto">
            <div className="glass-card rounded-xl p-6">
              {/* Frame strip */}
              <div className="flex gap-1.5 overflow-hidden mb-4">
                {Array.from({ length: 15 }, (_, i) => {
                  const isActive = Math.floor(currentFrame / 4) === i;
                  return (
                    <div
                      key={i}
                      className={`flex-shrink-0 w-16 h-9 rounded transition-all duration-300 ${
                        isActive
                          ? 'ring-1 ring-[var(--crimson)] scale-110 shadow-[0_0_15px_rgba(255,0,60,0.3)]'
                          : 'opacity-40 hover:opacity-60'
                      }`}
                    >
                      <div className={`w-full h-full rounded bg-gradient-to-br ${
                        i % 4 === 0 ? 'from-red-900/50 to-black' :
                        i % 4 === 1 ? 'from-gray-800/80 to-red-950/30' :
                        i % 4 === 2 ? 'from-[var(--crimson-dark)]/25 to-black' :
                        'from-gray-900 to-red-900/20'
                      }`} />
                    </div>
                  );
                })}
              </div>

              {/* Progress bar */}
              <div className="h-[3px] bg-white/[0.05] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--crimson-dark)] via-[var(--crimson)] to-[var(--crimson-light)]"
                  style={{ width: `${((currentFrame + 1) / frameCount) * 100}%` }}
                  transition={{ duration: 0.08 }}
                />
              </div>

              {/* Time markers */}
              <div className="flex justify-between mt-2">
                <span className="text-[10px] font-mono text-[var(--text-muted)]">00:00</span>
                <span className="text-[10px] font-mono text-[var(--text-muted)]">00:{String(Math.floor((currentFrame / 14) * 10)).padStart(2, '0')}</span>
                <span className="text-[10px] font-mono text-[var(--text-muted)]">00:04</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Cinematic letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#050505] to-transparent z-20" />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#050505] to-transparent z-20" />
    </section>
  );
}
