'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

const projects = [
  {
    id: 1, title: 'RAG-Powered Document Intelligence System', year: '2025',
    category: 'LangChain / RAG / Streamlit',
    description: 'Built a production-grade RAG pipeline using LangChain, FAISS, and OpenAI API. Users query any PDF in natural language and receive source-grounded, citation-backed answers with zero hallucinations.',
    highlight: 'Cut irrelevant retrieval by 40% via optimized chunking & embedding.',
    tags: ['LangChain', 'FAISS', 'OpenAI API', 'RAG', 'Streamlit'],
    num: '01',
    // Unique card theme
    themeBg: '#0d0d24', themeGlow: '#4466ff', themeGlowAlpha: 'rgba(68,102,255,0.15)',
    borderActive: 'rgba(68,102,255,0.55)',
  },
  {
    id: 2, title: 'Multi-Agent Research Assistant — AutoGen', year: '2025',
    category: 'AutoGen / Multi-Agent / LLM',
    description: 'Designed a 3-agent AutoGen system (Researcher, Critic, Synthesizer) that autonomously decomposes research queries, cross-examines sources, and delivers structured reports with no human in the loop.',
    highlight: '45-minute research task → under 3 minutes.',
    tags: ['AutoGen', 'Multi-Agent', 'LLM', 'Python'],
    num: '02',
    themeBg: '#140820', themeGlow: '#9b59b6', themeGlowAlpha: 'rgba(155,89,182,0.15)',
    borderActive: 'rgba(155,89,182,0.55)',
  },
  {
    id: 3, title: 'Autonomous AI Agent — Task Orchestration Engine', year: '2024',
    category: 'Agentic AI / Tool-Use / Python',
    description: 'Architected a multi-step agent using Python and OpenAI API that decomposes user goals into sub-tasks, chains tool calls, and self-corrects on failure.',
    highlight: '85%+ success rate across 20+ edge-case prompts.',
    tags: ['Python', 'OpenAI API', 'Agentic AI', 'Tool-Use'],
    num: '03',
    themeBg: '#180a00', themeGlow: '#e8491a', themeGlowAlpha: 'rgba(232,73,26,0.15)',
    borderActive: 'rgba(232,73,26,0.55)',
  },
  {
    id: 4, title: 'Conversational AI Chatbot — RV Robotiesta Hackathon', year: '2024',
    category: 'NLP / Chatbot / Hackathon',
    description: 'Built an NLP-powered chatbot with multi-turn context management and intent classification. Top 10 Finalist among 100+ teams at RV College of Engineering.',
    highlight: 'Top 10 Finalist among 100+ competing teams.',
    tags: ['NLP', 'Chatbot', 'Python', 'Hackathon'],
    num: '04',
    themeBg: '#001212', themeGlow: '#00d4aa', themeGlowAlpha: 'rgba(0,212,170,0.12)',
    borderActive: 'rgba(0,212,170,0.55)',
  },
];

function ProjectCard({ project, i }: { project: typeof projects[0]; i: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [active, setActive] = useState(false);

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.3 } }}
      onClick={() => setActive(v => !v)}
      className="group relative flex flex-col justify-between p-8 rounded-3xl border overflow-hidden cursor-pointer select-none"
      style={{
        background: active ? project.themeBg : 'rgba(255,255,255,0.04)',
        borderColor: active ? project.borderActive : 'rgba(255,255,255,0.08)',
        boxShadow: active ? `0 0 40px ${project.themeGlow}40, inset 0 0 0 1px ${project.borderActive}` : 'none',
        transition: 'background 0.4s, border-color 0.4s, box-shadow 0.4s',
      }}
      onMouseEnter={e => {
        if (!active) {
          e.currentTarget.style.borderColor = project.borderActive;
          e.currentTarget.style.boxShadow = `0 0 30px ${project.themeGlow}30`;
        }
      }}
      onMouseLeave={e => {
        if (!active) {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
          e.currentTarget.style.boxShadow = 'none';
        }
      }}
    >
      {/* Animated top gradient line */}
      <motion.div className="absolute top-0 left-0 h-0.5"
        style={{ background: `linear-gradient(to right, ${project.themeGlow}, transparent)` }}
        initial={{ width: '0%' }}
        animate={isInView ? { width: '100%' } : {}}
        transition={{ duration: 0.9, delay: i * 0.12 + 0.3 }} />

      {/* Glow blob behind card on active */}
      <motion.div className="absolute inset-0 pointer-events-none rounded-3xl"
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ background: `radial-gradient(circle at 30% 30%, ${project.themeGlowAlpha}, transparent 70%)` }} />

      {/* Watermark number */}
      <span className="absolute bottom-4 right-6 text-[6rem] font-black leading-none pointer-events-none select-none"
        style={{ color: `${project.themeGlow}10` }}>{project.num}</span>

      <div className="relative z-10 mb-8">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <span className="inline-block py-1 px-3 rounded-full text-xs font-medium tracking-wide border"
            style={{ background: `${project.themeGlow}18`, borderColor: `${project.themeGlow}35`, color: 'rgba(255,255,255,0.7)' }}>
            {project.category}
          </span>
          <span className="text-sm font-mono text-white/25">{project.year}</span>
        </div>
        <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 leading-snug">{project.title}</h3>
        <p className="text-white/50 leading-relaxed font-light text-sm mb-5">{project.description}</p>
        {project.highlight && (
          <div className="flex items-start gap-2">
            <span style={{ color: project.themeGlow }} className="mt-0.5 flex-shrink-0 text-xs">✦</span>
            <span className="text-xs font-medium text-white/60">{project.highlight}</span>
          </div>
        )}
        {/* Click hint */}
        <p className="mt-4 text-xs text-white/20">{active ? '▼ Click to collapse' : '▶ Click for focus view'}</p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
        {project.tags.map(tag => (
          <motion.span key={tag} whileHover={{ scale: 1.1 }}
            className="text-xs font-mono py-1 px-2 rounded cursor-default transition-all duration-200"
            style={{ color: 'rgba(255,255,255,0.5)', background: active ? `${project.themeGlow}15` : 'rgba(255,255,255,0.05)', border: `1px solid ${active ? `${project.themeGlow}30` : 'rgba(255,255,255,0.08)'}` }}>
            {tag}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const ghostY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section id="projects" ref={sectionRef}
      className="relative z-20 w-full min-h-screen py-32 px-6 md:px-12 lg:px-24 border-t border-white/[0.06] overflow-hidden"
      style={{ background: 'rgba(123,47,255,0.03)' }}>

      <motion.p style={{ y: ghostY, color: 'rgba(232,73,26,0.04)' }}
        className="absolute right-0 top-20 text-[12vw] font-black select-none pointer-events-none tracking-tight uppercase"
      >Work</motion.p>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] font-medium mb-4" style={{ color: '#e8491a' }}>
            03 — Projects
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2 initial={{ y: 80, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Selected Works</motion.h2>
          </div>
          <motion.div initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="w-20 h-1 rounded-full" style={{ background: 'linear-gradient(to right, #e8491a, #7b2fff)' }} />
          <p className="mt-4 text-white/30 text-xs">Click any card for a focus view</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
