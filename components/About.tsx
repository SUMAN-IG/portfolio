'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

// ── Typewriter hook ────────────────────────────────────
const ROLES = ['AI/ML Engineer', 'AI Agent Developer', 'LLM Systems Builder', 'RAG Specialist'];
function useTypewriter(items: string[], pauseMs = 1800, typeSpeed = 60, deleteSpeed = 35) {
  const [display, setDisplay] = useState('');
  const [phase, setPhase] = useState<'type' | 'pause' | 'delete'>('type');
  const [roleIdx, setRoleIdx] = useState(0);
  useEffect(() => {
    const target = items[roleIdx % items.length];
    let t: ReturnType<typeof setTimeout>;
    if (phase === 'type') {
      if (display.length < target.length) {
        t = setTimeout(() => setDisplay(target.slice(0, display.length + 1)), typeSpeed);
      } else { t = setTimeout(() => setPhase('pause'), pauseMs); }
    } else if (phase === 'pause') {
      t = setTimeout(() => setPhase('delete'), 200);
    } else {
      if (display.length > 0) {
        t = setTimeout(() => setDisplay(display.slice(0, -1)), deleteSpeed);
      } else { setRoleIdx(i => i + 1); setPhase('type'); }
    }
    return () => clearTimeout(t);
  }, [display, phase, roleIdx, items, pauseMs, typeSpeed, deleteSpeed]);
  return display;
}

// ── Animated counter ────────────────────────────────────
function Counter({ to, label, suffix = '' }: { to: number; label: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const dur = 1400;
    const step = 16;
    const inc = to / (dur / step);
    const id = setInterval(() => {
      start = Math.min(start + inc, to);
      setVal(Math.round(start));
      if (start >= to) clearInterval(id);
    }, step);
    return () => clearInterval(id);
  }, [inView, to]);
  return (
    <div className="flex flex-col items-center gap-1">
      <span ref={ref} className="text-3xl md:text-4xl font-black" style={{ color: '#e8491a' }}>
        {val}{suffix}
      </span>
      <span className="text-white/50 text-xs text-center leading-tight max-w-[100px]">{label}</span>
    </div>
  );
}

// ── Floating orb ───────────────────────────────────────
function Orb({ x, y, size, color, delay }: { x: string; y: string; size: number; color: string; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: x, top: y, width: size, height: size, background: color, filter: 'blur(60px)', opacity: 0.25 }}
      animate={{ y: [0, -24, 0], scale: [1, 1.08, 1], opacity: [0.2, 0.32, 0.2] }}
      transition={{ duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const typewriter = useTypewriter(ROLES);

  const stats = [
    { to: 4, label: 'Projects Shipped', suffix: '+' },
    { to: 10, label: 'Hackathon Finalist (Top)', suffix: '' },
    { to: 3, label: 'AI Frameworks Mastered', suffix: '+' },
  ];

  const bio = `I'm Suman Rana, a CS undergrad from Vemana Institute of Technology, Bengaluru, building at the intersection of LLMs, agentic AI, and real-world automation. I don't just study AI — I ship it. From production-grade RAG pipelines to autonomous multi-agent systems, I build tools that solve real problems. Top 10 Finalist at RV Robotiesta Hackathon. Self-taught across LangChain, AutoGen, and OpenAI APIs — learning by building, breaking, and rebuilding until it works in production.`;

  const contacts = [
    { icon: '📍', label: 'Location', value: 'Bengaluru, Karnataka, India', href: null },
    { icon: '✉️', label: 'Email',    value: 'sumanrana6297@gmail.com',     href: 'mailto:sumanrana6297@gmail.com' },
    { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/sumanrana-642806330', href: 'https://linkedin.com/in/sumanrana-642806330' },
    { icon: '🐙', label: 'GitHub',   value: 'github.com/SUMAN-IG',         href: 'https://github.com/SUMAN-IG' },
  ];

  return (
    <section id="about" ref={sectionRef}
      className="relative z-20 w-full py-32 px-6 md:px-12 lg:px-24 border-t border-white/[0.06] overflow-hidden"
      style={{ background: 'rgba(255,60,30,0.025)' }}
    >
      {/* Floating orbs */}
      <Orb x="5%"  y="10%" size={280} color="#e8491a" delay={0} />
      <Orb x="70%" y="60%" size={240} color="#7b2fff" delay={2} />
      <Orb x="40%" y="80%" size={200} color="#e8491a" delay={4} />

      {/* Ghost label */}
      <motion.p
        className="absolute -right-6 top-16 text-[11vw] font-black select-none pointer-events-none tracking-tight uppercase"
        style={{ color: 'rgba(232,73,26,0.04)' }}
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      >About</motion.p>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-16">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] font-medium mb-4" style={{ color: '#e8491a' }}>
            01 — About
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2 initial={{ y: 80, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Who I Am</motion.h2>
          </div>
          <motion.div initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-20 h-1 rounded-full" style={{ background: 'linear-gradient(to right, #e8491a, #7b2fff)' }} />
        </div>

        {/* Main glowing card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl p-px overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(232,73,26,0.3), rgba(123,47,255,0.2), rgba(255,255,255,0.06))' }}
        >
          {/* Animated border pulse */}
          <motion.div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ background: 'linear-gradient(135deg, rgba(232,73,26,0.2), rgba(123,47,255,0.15), transparent)', borderRadius: 'inherit' }}
          />

          <div className="relative rounded-[calc(1.5rem-1px)] p-8 md:p-12"
            style={{ background: 'rgba(10,4,2,0.85)', backdropFilter: 'blur(24px)' }}>

            {/* Name + typewriter */}
            <div className="mb-8">
              <motion.h3
                initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="text-3xl md:text-4xl font-black text-white mb-2">Suman Rana</motion.h3>
              <div className="flex items-center gap-2 h-7">
                <span className="text-base md:text-lg font-semibold" style={{ color: '#e8491a' }}>{typewriter}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-0.5 h-5 rounded-full" style={{ background: '#e8491a' }} />
              </div>
            </div>

            {/* Bio + contacts grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
              {/* Left: bio */}
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  className="text-white/70 leading-[1.85] font-light text-base"
                >{bio}</motion.p>

                {/* Stat counters */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.5 }}
                  className="mt-10 pt-8 border-t border-white/[0.07] grid grid-cols-3 gap-4"
                >
                  {stats.map(s => <Counter key={s.label} to={s.to} label={s.label} suffix={s.suffix} />)}
                </motion.div>
              </div>

              {/* Right: contact cards */}
              <div className="flex flex-col gap-3">
                {contacts.map((item, i) => (
                  <motion.div key={item.label}
                    initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.55, delay: 0.3 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,73,26,0.4)'; e.currentTarget.style.background = 'rgba(232,73,26,0.06)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                  >
                    <span className="text-xl w-8 text-center flex-shrink-0">{item.icon}</span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs text-white/30 uppercase tracking-widest font-medium mb-0.5">{item.label}</span>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer"
                          className="text-white/60 group-hover:text-white text-sm truncate transition-colors">{item.value}</a>
                      ) : (
                        <span className="text-white/60 text-sm truncate">{item.value}</span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
