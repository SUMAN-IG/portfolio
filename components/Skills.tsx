'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  { category: 'Languages',
    skills: ['Python', 'C', 'C++', 'Java', 'SQL', 'Bash/Shell Scripting'] },
  { category: 'AI & LLMs',
    skills: ['LangChain', 'AutoGen', 'OpenAI API', 'Gemini API', 'Prompt Engineering', 'RAG', 'Fine-Tuning', 'FAISS', 'ChromaDB', 'Hugging Face Transformers'] },
  { category: 'ML / Data',
    skills: ['Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Visualization', 'Statistical Analysis'] },
  { category: 'Automation',
    skills: ['Agentic Pipelines', 'Tool-Use Integration', 'Workflow Orchestration', 'Process Automation', 'Task Scheduling'] },
  { category: 'Tools',
    skills: ['Git', 'GitHub', 'Replit', 'VS Code', 'Google Colab', 'Jupyter Notebook', 'Streamlit', 'Linux'] },
  { category: 'Cloud & DevOps',
    skills: ['Google Cloud Platform', 'Firebase', 'Docker (basics)', 'REST API Integration', 'CI/CD Pipelines'] },
  { category: 'Concepts',
    skills: ['Intelligent System Design', 'REST APIs', 'OOP', 'NLP', 'Multi-Agent Architectures'] },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const ghostX = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="skills" ref={sectionRef}
      className="relative z-20 w-full py-32 px-6 md:px-12 lg:px-24 border-t border-white/[0.06] overflow-hidden">

      <motion.p style={{ x: ghostX, color: 'rgba(123,47,255,0.05)' }}
        className="absolute -left-4 bottom-12 text-[12vw] font-black select-none pointer-events-none tracking-tight uppercase"
      >Skills</motion.p>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] font-medium mb-4" style={{ color: '#e8491a' }}>
            02 — Skills
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2 initial={{ y: 80, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">My Arsenal</motion.h2>
          </div>
          <motion.div initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="w-20 h-1 rounded-full" style={{ background: 'linear-gradient(to right, #7b2fff, #e8491a)' }} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((cat, catIdx) => {
            const fromLeft = catIdx % 2 === 0;
            return (
              <motion.div key={cat.category}
                initial={{ opacity: 0, x: fromLeft ? -60 : 60, rotateY: fromLeft ? -8 : 8 }}
                animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                transition={{ duration: 0.7, delay: catIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative p-6 rounded-3xl border transition-colors duration-300 overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)', perspective: 800 }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,73,26,0.3)'; e.currentTarget.style.background = 'rgba(232,73,26,0.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              >
                {/* Corner glow */}
                <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl pointer-events-none"
                  style={{ background: '#e8491a' }} />

                <div className="relative z-10 mb-5 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#e8491a' }} />
                  <h3 className="text-sm font-semibold text-white/90 uppercase tracking-wide">{cat.category}</h3>
                </div>

                <div className="relative z-10 flex flex-wrap gap-2">
                  {cat.skills.map((skill, si) => (
                    <motion.span key={skill}
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: catIdx * 0.08 + si * 0.03 }}
                      whileHover={{ scale: 1.1 }}
                      className="inline-block text-xs font-medium px-3 py-1.5 rounded-full text-white/80 hover:text-white transition-all duration-200 cursor-default"
                      style={{ background: 'rgba(232,73,26,0.08)', border: '1px solid rgba(232,73,26,0.4)' }}
                    >{skill}</motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
