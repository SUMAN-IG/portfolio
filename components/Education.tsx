'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const educationData = [
  {
    institution: 'Vemana Institute of Technology',
    location: 'Koramangala, Bengaluru',
    degree: 'Bachelor of Engineering — Computer Science and Engineering',
    duration: 'Sep 2024 — Sep 2028',
    coursework: ['DSA', 'OOP', 'DBMS', 'Artificial Intelligence', 'Machine Learning Fundamentals', 'Computer Networks'],
    gradient: 'from-blue-500 to-emerald-500',
    accent: '#3b82f6',
  },
  {
    institution: 'Sri Sairam College of Engineering',
    location: 'Bengaluru',
    degree: 'Pre-University Certificate — Physics, Chemistry, Mathematics & Computer Science',
    duration: 'Apr 2022 — Apr 2024',
    coursework: [],
    gradient: 'from-purple-500 to-pink-500',
    accent: '#a855f7',
  },
];

export default function Education() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative z-20 w-full bg-[#080808] py-32 px-6 md:px-12 lg:px-24 border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] text-white/40 font-medium mb-4"
          >
            04 — Education
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
            >
              Academic Background
            </motion.h2>
          </div>
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
          />
        </div>

        {/* Timeline layout */}
        <div className="relative pl-8 md:pl-16">
          {/* Vertical scroll-drawn timeline line */}
          <div className="absolute left-0 top-4 bottom-4 w-px bg-white/[0.06]">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"
              style={{ height: lineH }}
            />
          </div>

          <div className="flex flex-col gap-16">
            {educationData.map((edu, i) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: i * 0.2 + 0.1, type: 'spring', stiffness: 300 }}
                  className="absolute -left-8 md:-left-16 top-1 w-3 h-3 rounded-full border-2 border-white/20 z-10"
                  style={{ background: edu.accent, boxShadow: `0 0 12px ${edu.accent}80` }}
                />

                <motion.div
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                  className="group relative p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.07] hover:bg-white/[0.04] hover:border-white/10 transition-colors duration-300 overflow-hidden"
                >
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${edu.gradient} opacity-60`} />

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <span className={`text-xs font-semibold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${edu.gradient} mb-3 block`}>
                        {edu.location}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{edu.institution}</h3>
                      <p className="text-white/50 font-light mb-5">{edu.degree}</p>

                      {edu.coursework.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((c, ci) => (
                            <motion.span
                              key={c}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={isInView ? { opacity: 1, scale: 1 } : {}}
                              transition={{ delay: i * 0.2 + ci * 0.05 + 0.4 }}
                              className="text-xs text-white/40 bg-white/[0.04] border border-white/[0.08] px-3 py-1 rounded-full"
                            >
                              {c}
                            </motion.span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center gap-2 text-sm text-white/40 bg-white/[0.04] border border-white/[0.08] px-4 py-2 rounded-full font-mono">
                        📅 {edu.duration}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
