'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import SmokeEffect from './SmokeEffect';

export default function FrameToVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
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

    ctx.globalAlpha = 0.95;
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    ctx.globalAlpha = 1;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = 1920;
    canvas.height = 1080;

    // Preload
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/frames/frame-${String(i).padStart(3, '0')}.jpg`;
      images.push(img);
    }
    imagesRef.current = images;

    // Auto-play animation
    let frame = 0;
    let lastTime = 0;
    const fps = 12;
    const interval = 1000 / fps;

    const autoPlay = (time: number) => {
      if (!isInView) {
        animFrameRef.current = requestAnimationFrame(autoPlay);
        return;
      }

      if (time - lastTime >= interval) {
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black py-32"
    >
      {/* Canvas background */}
      <div className="absolute inset-0">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover opacity-40"
          style={{ filter: 'blur(2px)' }}
        />
        {/* Motion blur overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Smoke */}
      <SmokeEffect />

      {/* Red ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,20,60,0.08)_0%,_transparent_60%)]" />

      {/* Content */}
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1.5 }}
          className="text-center"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-crimson mb-6 inline-block">Our Signature Process</span>

          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 text-glow leading-tight">
            Turning Static Frames
            <br />
            <span className="text-crimson">Into Living Visual Stories</span>
          </h2>

          <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-base md:text-lg mb-12">
            Our proprietary frame-to-video pipeline transforms individual frames into fluid, cinematic animations with smooth interpolation, motion blur, and dramatic transitions.
          </p>

          {/* Frame counter */}
          <div className="flex items-center justify-center gap-12 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{currentFrame + 1}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mt-1">Current Frame</div>
            </div>
            <div className="w-[1px] h-12 bg-white/10" />
            <div className="text-center">
              <div className="text-3xl font-bold text-crimson">{frameCount}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mt-1">Total Frames</div>
            </div>
            <div className="w-[1px] h-12 bg-white/10" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white">12</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mt-1">FPS Output</div>
            </div>
          </div>

          {/* Frame strip preview */}
          <div className="relative overflow-hidden rounded-lg glass p-4 max-w-4xl mx-auto">
            <div className="flex gap-2 overflow-hidden">
              {Array.from({ length: 12 }, (_, i) => (
                <div
                  key={i}
                  className={`flex-shrink-0 w-24 h-14 rounded overflow-hidden transition-all duration-300 ${
                    Math.floor(currentFrame / 5) === i
                      ? 'ring-2 ring-crimson scale-105'
                      : 'opacity-50'
                  }`}
                >
                  <div className={`w-full h-full bg-gradient-to-br ${
                    i % 3 === 0 ? 'from-red-900/60 to-black' :
                    i % 3 === 1 ? 'from-gray-800 to-red-950/40' :
                    'from-crimson-dark/30 to-black'
                  }`} />
                </div>
              ))}
            </div>

            {/* Progress bar */}
            <div className="mt-3 h-[2px] bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-crimson"
                style={{ width: `${((currentFrame + 1) / frameCount) * 100}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Cinematic bars */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black to-transparent z-20" />
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent z-20" />
    </section>
  );
}
