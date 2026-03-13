'use client';
// Performance: all scroll-driven transforms use useTransform only (no scroll springs)
// Springs only used for isolated UI interactions (magnetic button cursor tracking)

import { useScroll, motion, useTransform, useSpring, AnimatePresence, useMotionValue } from 'framer-motion';
import { useEffect, useState } from 'react';

/** Animated typewriter for the subtitle cycling through roles */
const roles = [
  'AI ENGINEER IN PROGRESS',
  'LLM SYSTEMS BUILDER',
  'AGENT DEVELOPER',
  'RAG PIPELINE ARCHITECT',
];

function TypewriterText() {
  const [idx, setIdx] = useState(0);
  const [display, setDisplay] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[idx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && display.length < current.length) {
      timeout = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), 60);
    } else if (!deleting && display.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && display.length > 0) {
      timeout = setTimeout(() => setDisplay(display.slice(0, -1)), 35);
    } else if (deleting && display.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [display, deleting, idx]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
      {display}
      <span className="inline-block w-0.5 h-[1em] bg-blue-400 ml-0.5 animate-pulse align-middle" />
    </span>
  );
}

/** Magnetic button component that follows cursor */
function MagneticButton({ onClick }: { onClick: () => void }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const springX = useSpring(pos.x, { stiffness: 150, damping: 25, restDelta: 0.5 });
  const springY = useSpring(pos.y, { stiffness: 150, damping: 25, restDelta: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPos({ x: (e.clientX - cx) * 0.35, y: (e.clientY - cy) * 0.35 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setPos({ x: 0, y: 0 });
  };

  return (
    <motion.button
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.95 }}
      className="relative group mt-10 px-8 py-4 rounded-full overflow-hidden border border-white/20 text-white font-semibold text-sm tracking-[0.15em] uppercase pointer-events-auto"
    >
      {/* animated gradient background */}
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      {/* shimmer sweep */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          />
        )}
      </AnimatePresence>
      <span className="relative z-10 flex items-center gap-3">
        Explore My Work
        <motion.span
          animate={{ x: hovered ? 6 : 0 }}
          transition={{ duration: 0.25 }}
        >
          ↓
        </motion.span>
      </span>
    </motion.button>
  );
}

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  // Section 1 — Hero (0–20%)
  const opacity1 = useTransform(scrollYProgress, [0, 0.08, 0.18], [1, 1, 0]);
  const scale1 = useTransform(scrollYProgress, [0, 0.18], [1, 0.88]);
  const y1 = useTransform(scrollYProgress, [0, 0.18], [0, -80]);

  // Section 2 — (20–50%)
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.28, 0.42, 0.5], [0, 1, 1, 0]);
  const x2 = useTransform(scrollYProgress, [0.2, 0.5], [-80, 80]);

  // Section 3 — (50–80%)
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.58, 0.72, 0.8], [0, 1, 1, 0]);
  const x3 = useTransform(scrollYProgress, [0.5, 0.8], [80, -80]);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="absolute inset-0 z-10 pointer-events-none h-[500vh]">

      {/* ── SECTION 1: Hero ─────────────────────────────────────── */}
      <div className="sticky top-0 left-0 h-screen w-full flex items-center justify-center">
        <motion.div
          style={{ opacity: opacity1, scale: scale1, y: y1 }}
          className="text-center px-6 flex flex-col items-center"
        >
          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur text-xs text-white/60 tracking-widest uppercase mb-8 font-medium"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for Internship
          </motion.div>

          {/* Name — letter stagger */}
          <div className="overflow-hidden mb-3">
            <motion.h1
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl sm:text-8xl md:text-[10rem] font-black tracking-[-0.03em] text-white leading-none"
            >
              SUMAN
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl sm:text-8xl md:text-[10rem] font-black tracking-[-0.03em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 leading-none"
            >
              RANA
            </motion.h1>
          </div>

          {/* Typewriter subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-base sm:text-xl md:text-2xl font-mono font-light tracking-[0.12em] min-h-[2rem]"
          >
            <TypewriterText />
          </motion.p>

          {/* CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <MagneticButton onClick={scrollToAbout} />
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          >
            <span className="text-xs text-white/30 tracking-[0.25em] uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* ── SECTION 2: What I Build ──────────────────────────────── */}
      <div className="absolute top-[150vh] left-0 h-screen w-full flex items-center px-8 md:px-24 max-w-7xl mx-auto">
        <motion.div
          style={{ opacity: opacity2, x: x2 }}
          className="text-left max-w-2xl"
        >
          {/* Section label */}
          <motion.p className="text-xs uppercase tracking-[0.3em] text-white/30 font-medium mb-6">
            What I Build
          </motion.p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            I ship{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              intelligent systems.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/50 font-light leading-relaxed">
            RAG pipelines, multi-agent orchestrators, and LLM-powered tools that solve real problems — not toy demos.
          </p>

          {/* Floating stat chips */}
          <div className="flex flex-wrap gap-3 mt-10">
            {['LangChain', 'AutoGen', 'OpenAI', 'FAISS', 'Streamlit'].map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08 }}
                className="text-xs px-4 py-2 rounded-full border border-white/10 bg-white/[0.04] text-white/60 font-mono"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── SECTION 3: Philosophy ────────────────────────────────── */}
      <div className="absolute top-[300vh] left-0 h-screen w-full flex items-center justify-end px-8 md:px-24 max-w-7xl mx-auto">
        <motion.div
          style={{ opacity: opacity3, x: x3 }}
          className="text-right max-w-2xl"
        >
          <motion.p className="text-xs uppercase tracking-[0.3em] text-white/30 font-medium mb-6">
            My Edge
          </motion.p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            Beyond the{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              curriculum.
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/50 font-light leading-relaxed">
            Top 10 Finalist at RV Robotiesta Hackathon. Shipping production-grade agentic AI while most are still in tutorial hell.
          </p>

          {/* Stat highlights */}
          <div className="flex justify-end gap-10 mt-10">
            {[
              { val: '85%+', label: 'Agent success rate' },
              { val: '3 min', label: 'Research → Report' },
              { val: '40%', label: 'Retrieval noise cut' },
            ].map((stat) => (
              <div key={stat.label} className="text-right">
                <p className="text-2xl font-bold text-white">{stat.val}</p>
                <p className="text-xs text-white/40 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

    </div>
  );
}
