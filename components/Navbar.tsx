'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

const navLinks = [
  { label: 'About',          href: '#about' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Education',      href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume',         href: '#resume' },
  { label: 'Contact',        href: '#contact' },
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037
      -1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046
      c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z
      M5.337 7.433c-1.144 0-2.063-.927-2.063-2.065 0-1.138.92-2.063
      2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064
      2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839
      9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703
      -2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11
      -1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531
      1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338
      -2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688
      -.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564
      9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296
      2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7
      1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855
      0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019
      10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > lastScrollY.current + 8 && y > 120) {
        setHidden(true);
        setMenuOpen(false);
      } else if (y < lastScrollY.current - 8) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled ? 'backdrop-blur-xl border-b border-white/[0.06] bg-black/20' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center h-16 gap-4">

          {/* ── Social Icons (Left) ─────────────────── */}
          <div className="flex items-center gap-2 mr-auto">
            <a href="https://linkedin.com/in/sumanrana-642806330" target="_blank" rel="noopener noreferrer"
              className="group p-2 rounded-lg text-white/40 transition-all duration-200"
              style={{ '--glow': '#0a66c2' } as React.CSSProperties}
              onMouseEnter={e => {
                const el = e.currentTarget;
                el.style.color = '#0a66c2';
                el.style.background = 'rgba(10,102,194,0.12)';
                el.style.boxShadow = '0 0 12px rgba(10,102,194,0.35)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget;
                el.style.color = '';
                el.style.background = '';
                el.style.boxShadow = '';
              }}
              aria-label="LinkedIn"
            ><LinkedInIcon /></a>
            <a href="https://github.com/SUMAN-IG" target="_blank" rel="noopener noreferrer"
              className="p-2 rounded-lg text-white/40 transition-all duration-200"
              onMouseEnter={e => {
                const el = e.currentTarget;
                el.style.color = '#fff';
                el.style.background = 'rgba(255,255,255,0.08)';
                el.style.boxShadow = '0 0 12px rgba(255,255,255,0.15)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget;
                el.style.color = '';
                el.style.background = '';
                el.style.boxShadow = '';
              }}
              aria-label="GitHub"
            ><GitHubIcon /></a>
          </div>

          {/* ── Logo (center) ───────────────────────── */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-white font-black text-xl tracking-tight hover:opacity-70 transition-opacity"
          >
            SR<span style={{ color: '#e8491a' }}>.</span>
          </button>

          {/* ── Desktop nav links (right) ───────────── */}
          <ul className="hidden md:flex items-center gap-6 ml-auto">
            {navLinks.map(link => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="text-white/50 text-sm font-medium tracking-wide transition-colors duration-200 hover:text-white"
                  onMouseEnter={e => (e.currentTarget.style.color = '#e8491a')}
                  onMouseLeave={e => (e.currentTarget.style.color = '')}
                >{link.label}</button>
              </li>
            ))}
          </ul>

          {/* ── Mobile hamburger ────────────────────── */}
          <button onClick={() => setMenuOpen(v => !v)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 ml-2"
            aria-label="Toggle menu">
            {[0, 1, 2].map(i => (
              <span key={i} className={`block h-0.5 w-5 bg-white transition-all duration-300 ${
                i === 0 && menuOpen ? 'rotate-45 translate-y-2' :
                i === 1 && menuOpen ? 'opacity-0' :
                i === 2 && menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`} />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.22 }}
            className="fixed top-16 left-0 right-0 z-40 backdrop-blur-xl bg-black/50 border-b border-white/[0.06] py-6 flex flex-col items-center gap-5 md:hidden"
          >
            {navLinks.map(link => (
              <button key={link.href} onClick={() => handleNav(link.href)}
                className="text-white/70 text-base font-medium tracking-wide transition-colors"
                onMouseEnter={e => (e.currentTarget.style.color = '#e8491a')}
                onMouseLeave={e => (e.currentTarget.style.color = '')}>
                {link.label}
              </button>
            ))}
            {/* Mobile social links */}
            <div className="flex gap-4 mt-2 pt-4 border-t border-white/[0.06] w-full justify-center">
              <a href="https://linkedin.com/in/sumanrana-642806330" target="_blank" rel="noopener noreferrer"
                className="text-white/50 hover:text-[#0a66c2] transition-colors"><LinkedInIcon /></a>
              <a href="https://github.com/SUMAN-IG" target="_blank" rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"><GitHubIcon /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
