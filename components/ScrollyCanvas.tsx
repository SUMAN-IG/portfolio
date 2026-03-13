'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useTransform, useSpring, motion } from 'framer-motion';

const FRAME_COUNT = 120;

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(-1);

  const rawFrame = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);
  const springFrame = useSpring(rawFrame, { stiffness: 80, damping: 20, restDelta: 0.001 });

  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = new Array(FRAME_COUNT);
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i.toString().padStart(3, '0')}_delay-0.066s.png`;
      img.decoding = 'async';
      const idx = i;
      img.onload = img.onerror = () => {
        imgArray[idx] = img;
        if (++loadedCount === FRAME_COUNT) { imagesRef.current = imgArray; setIsLoaded(true); }
      };
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; lastFrameRef.current = -1; };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    return () => window.removeEventListener('resize', resize);
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const currentFrame = Math.round(springFrame.get());
    if (currentFrame === lastFrameRef.current) return;
    lastFrameRef.current = currentFrame;
    const img = imagesRef.current[currentFrame];
    if (!img) return;
    const { width: w, height: h } = canvas;
    const scale = Math.max(w / img.width, h / img.height);
    const x = (w - img.width * scale) / 2;
    const y = (h - img.height * scale) / 2;
    // Fill with top-of-gradient color so border area matches
    ctx.fillStyle = '#1a0a0a';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  }, [springFrame]);

  useEffect(() => {
    if (!isLoaded) return;
    const loop = () => { draw(); rafRef.current = requestAnimationFrame(loop); };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isLoaded, draw]);

  return (
    <div className="relative h-[500vh] w-full" id="scrolly-container">
      <div className="sticky top-0 left-0 h-screen w-full overflow-hidden" style={{ background: '#1a0a0a' }}>
        {!isLoaded && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-white/30 text-xs tracking-[0.3em] uppercase z-50 gap-4"
            style={{ background: '#1a0a0a' }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 rounded-full border-2 border-white/10"
              style={{ borderTopColor: '#e8491a' }}
            />
            Loading experience…
          </motion.div>
        )}
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>
    </div>
  );
}
