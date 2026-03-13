'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const achievements = [
  {
    title: 'Top 10 Finalist — RV Robotiesta Hackathon',
    org: 'RV College of Engineering, Bengaluru',
    year: '2024',
    description: 'Competed in the AI/ML track against 100+ teams, presenting a live conversational AI system to a panel of technical judges.',
    icon: '🏆',
    gradient: 'from-amber-400 to-yellow-500',
    accent: '#f59e0b',
  },
  {
    title: '36-Hour Hackathon Completion',
    org: 'Replit & Polaris School of Technology',
    year: '2024',
    description: 'Built and shipped a fully functional AI-powered application from scratch to live cloud deployment within the sprint window.',
    icon: '🚀',
    gradient: 'from-blue-400 to-indigo-500',
    accent: '#3b82f6',
  },
  {
    title: 'Data Analytics & Visualization Job Simulation',
    org: 'Accenture North America (Forage)',
    year: '2024',
    description: 'Analyzed real-world enterprise datasets, produced executive-ready visual reports, and delivered actionable business recommendations.',
    icon: '📊',
    gradient: 'from-emerald-400 to-teal-500',
    accent: '#10b981',
  },
];

/**
 * Counter that animates from 0 to a number when in view.
 * Only used for numeric highlights — here we use it for the year badge.
 */
function FlipCard({ item, i }: { item: typeof achievements[0]; i: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotateX: 20 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.75, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.25 } }}
      className="group relative flex flex-col p-8 rounded-3xl bg-white/[0.02] border border-white/[0.07] overflow-hidden"
      style={{ perspective: 800 }}
    >
      {/* Animated corner ray on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at top left, ${item.accent}22 0%, transparent 60%)`,
        }}
      />

      {/* Animated border on hover */}
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${item.accent}40` }}
      />

      <div className="relative z-10">
        {/* Icon + year */}
        <div className="flex items-center justify-between mb-6">
          <motion.span
            className="text-4xl"
            animate={{ rotate: [0, -10, 10, -6, 0] }}
            transition={{ delay: i * 0.14 + 0.6, duration: 0.6, ease: 'easeInOut' }}
          >
            {item.icon}
          </motion.span>
          <span className={`text-xs font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${item.gradient}`}>
            {item.year}
          </span>
        </div>

        <h3 className="text-base font-semibold text-white mb-1 leading-snug">{item.title}</h3>
        <p className={`text-xs font-medium mb-5 text-transparent bg-clip-text bg-gradient-to-r ${item.gradient}`}>
          {item.org}
        </p>
        <p className="text-white/45 text-sm leading-relaxed font-light">{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="certifications"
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
            05 — Certifications & Achievements
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: 80, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
            >
              Milestones
            </motion.h2>
          </div>
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-20 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((item, i) => (
            <FlipCard key={item.title} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
