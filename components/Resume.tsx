'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

// ─────────────────────────────────────────────────────────────────────────────
// UPDATE THIS PATH once the user drops their resume PDF into /public/resume.pdf
// ─────────────────────────────────────────────────────────────────────────────
const RESUME_PATH = '/resume.pdf';
const RESUME_FILENAME = 'Suman_Rana_Resume.pdf';

const highlights = [
  { icon: '🤖', label: 'AI/ML Engineering' },
  { icon: '🔗', label: 'LangChain & AutoGen' },
  { icon: '📄', label: 'RAG Pipelines' },
  { icon: '🏆', label: 'Top 10 Hackathon' },
  { icon: '🐍', label: 'Python & SQL' },
  { icon: '📊', label: 'Data Analysis' },
];

export default function Resume() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('sumanrana6297@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="resume"
      ref={ref}
      className="relative z-20 w-full bg-[#080808] py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden"
    >
      {/* Ambient glow behind the CTA card */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-600/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section heading */}
        <div className="mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] text-white/40 font-medium mb-4"
          >
            06 — Resume
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
            >
              My Resume
            </motion.h2>
          </div>
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Skill highlights cascade */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-white/50 font-light leading-relaxed text-lg mb-10">
              A snapshot of my skills, projects, and achievements — from RAG pipelines to hackathon wins.
              Available for AI/ML internship roles.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <span className="text-lg">{h.icon}</span>
                  <span className="text-white/60 text-sm font-medium">{h.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Download card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <motion.div
              className="relative w-full max-w-md p-px rounded-3xl"
              style={{
                background: hovered
                  ? 'linear-gradient(135deg, #6366f1, #a855f7, #3b82f6)'
                  : 'rgba(255,255,255,0.07)',
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <div className="relative bg-[#0e0e14] rounded-[calc(1.5rem-1px)] p-10 flex flex-col items-center text-center overflow-hidden">
                {/* Shimmer on hover */}
                <AnimatePresence>
                  {hovered && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-indigo-600/8 via-purple-600/5 to-blue-600/8 pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                </AnimatePresence>

                {/* Document icon */}
                <motion.div
                  animate={{ y: hovered ? -4 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative mb-8"
                >
                  <div className="w-20 h-24 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/10">
                    <svg className="w-10 h-10 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 rounded-xl border border-indigo-400/30"
                    animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </motion.div>

                <h3 className="text-xl font-bold text-white mb-1">{RESUME_FILENAME.replace('_', ' ').replace('.pdf', '')}</h3>
                <p className="text-white/40 text-sm mb-8">PDF · Updated 2025</p>

                {/* Download button */}
                <a
                  href={RESUME_PATH}
                  download={RESUME_FILENAME}
                  className="relative w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm tracking-wide transition-all duration-300 overflow-hidden flex items-center justify-center gap-2 group/btn"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                    initial={{ x: '-100%' }}
                    animate={{ x: '200%' }}
                    transition={{ duration: 1.2, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2 }}
                  />
                  <svg className="w-4 h-4 flex-shrink-0 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span className="relative z-10">Download Resume</span>
                </a>

                {/* View online link */}
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-xs text-white/30 hover:text-white/60 transition-colors underline underline-offset-4"
                >
                  View in browser →
                </a>
              </div>
            </motion.div>

            {/* Quick email CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-6 flex items-center gap-3 text-sm text-white/30"
            >
              <span>Or reach me at</span>
              <button
                onClick={handleCopyEmail}
                className="text-indigo-400/80 hover:text-indigo-400 transition-colors font-medium relative"
              >
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.span key="copied" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="text-emerald-400">
                      Copied! ✓
                    </motion.span>
                  ) : (
                    <motion.span key="email" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
                      sumanrana6297@gmail.com
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
