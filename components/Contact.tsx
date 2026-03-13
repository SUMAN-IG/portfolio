'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

const contactLinks = [
  { icon: '✉️', label: 'Email',    value: 'sumanrana6297@gmail.com',              href: 'mailto:sumanrana6297@gmail.com', accent: '#e8491a' },
  { icon: '📞', label: 'Phone',    value: '+91 6297379254',                        href: 'tel:+916297379254',             accent: '#7b2fff' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/sumanrana-642806330',   href: 'https://linkedin.com/in/sumanrana-642806330', accent: '#e8491a' },
  { icon: '🐙', label: 'GitHub',   value: 'github.com/SUMAN-IG',                  href: 'https://github.com/SUMAN-IG',   accent: '#7b2fff' },
];

const LinkedInSVG = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.927-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
  </svg>
);
const GitHubSVG = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

function InputField({ id, name, label, type = 'text', placeholder, value, onChange, required }: {
  id: string; name: string; label: string; type?: string; placeholder: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs text-white/40 uppercase tracking-widest font-medium">{label}</label>
      <div className="relative">
        <input id={id} name={name} type={type} required={required} value={value} onChange={onChange}
          placeholder={placeholder} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className="w-full rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none transition-all duration-200"
          style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${focused ? 'rgba(232,73,26,0.5)' : 'rgba(255,255,255,0.09)'}` }} />
        <motion.div className="absolute inset-0 rounded-xl pointer-events-none"
          animate={{ boxShadow: focused ? '0 0 0 1.5px rgba(232,73,26,0.3)' : '0 0 0 0px transparent' }}
          transition={{ duration: 0.2 }} />
      </div>
    </div>
  );
}

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 1200));
    setSending(false); setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" ref={sectionRef}
      className="relative z-20 w-full py-32 px-6 md:px-12 lg:px-24 border-t border-white/[0.06] overflow-hidden"
      style={{ background: 'rgba(123,47,255,0.03)' }}>

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(232,73,26,0.06)' }} />
        <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: 'rgba(123,47,255,0.06)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] font-medium mb-4" style={{ color: '#e8491a' }}>
            07 — Contact
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2 initial={{ y: 80, opacity: 0 }} animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Let&apos;s Work Together</motion.h2>
          </div>
          <motion.div initial={{ scaleX: 0, originX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="w-20 h-1 rounded-full" style={{ background: 'linear-gradient(to right, #e8491a, #7b2fff)' }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: links */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-white/60 font-light leading-relaxed mb-10 text-lg">
              Open to AI/ML internship opportunities, freelance projects, and collaborations. Let&apos;s build something intelligent together.
            </p>
            <div className="flex flex-col gap-4">
              {contactLinks.map((link, i) => (
                <motion.a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.25 + i * 0.1 }}
                  whileHover={{ x: 8, transition: { duration: 0.2 } }}
                  className="group flex items-center gap-4 p-5 rounded-2xl border relative overflow-hidden transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${link.accent}45`; e.currentTarget.style.background = `${link.accent}08`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                >
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: link.accent }} />
                  <span className="text-2xl w-10 text-center">{link.icon}</span>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-widest font-medium mb-0.5">{link.label}</p>
                    <p className="text-sm font-medium" style={{ color: link.accent }}>{link.value}</p>
                  </div>
                  <span className="ml-auto text-white/20 group-hover:text-white/50 text-sm transition-colors">→</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative p-8 rounded-3xl overflow-hidden border"
            style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' }}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.5, type: 'spring' }}
                  className="flex flex-col items-center justify-center min-h-[360px] text-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, delay: 0.1 }} className="text-6xl mb-6">🎉</motion.span>
                  <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
                  <p className="text-white/40 text-sm">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                  <button onClick={() => setSent(false)} className="mt-8 text-xs text-white/30 hover:text-white/60 transition-colors underline underline-offset-4">Send another</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-5">
                  <h3 className="text-lg font-semibold text-white mb-1">Send a Message</h3>
                  <InputField id="name" name="name" label="Name" placeholder="Your name" value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
                  <InputField id="email" name="email" label="Email" type="email" placeholder="your@email.com" value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs text-white/40 uppercase tracking-widest font-medium">Message</label>
                    <textarea id="message" name="message" rows={4} required value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      placeholder="What would you like to discuss?"
                      className="w-full rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none transition-all duration-200 resize-none"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)' }} />
                  </div>
                  <motion.button type="submit" disabled={sending}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="relative mt-2 w-full py-3.5 px-6 rounded-xl text-white font-semibold text-sm tracking-wide overflow-hidden disabled:opacity-60"
                    style={{ background: 'linear-gradient(to right, #e8491a, #c0390e)' }}
                    onMouseEnter={e => (e.currentTarget.style.filter = 'brightness(1.15)')}
                    onMouseLeave={e => (e.currentTarget.style.filter = '')}>
                    <AnimatePresence>
                      {!sending && <motion.span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12"
                        initial={{ x: '-100%' }} animate={{ x: '200%' }} transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }} />}
                    </AnimatePresence>
                    <span className="relative z-10">
                      {sending ? (
                        <span className="flex items-center justify-center gap-2">
                          <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                            className="inline-block w-4 h-4 rounded-full"
                            style={{ border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff' }} />
                          Sending…
                        </span>
                      ) : 'Send Message →'}
                    </span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ── Bottom social links ─────────────────────────── */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-24 pt-12 border-t border-white/[0.06] flex flex-col items-center gap-6">
          <p className="text-white/30 text-sm uppercase tracking-[0.25em] font-medium">Find me online</p>
          <div className="flex items-center gap-5 flex-wrap justify-center">
            {/* LinkedIn */}
            <a href="https://linkedin.com/in/sumanrana-642806330" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border text-white/50 text-sm font-medium transition-all duration-300"
              style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#0a66c2'; e.currentTarget.style.borderColor = 'rgba(10,102,194,0.5)'; e.currentTarget.style.background = 'rgba(10,102,194,0.08)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(10,102,194,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = ''; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.boxShadow = ''; }}>
              <LinkedInSVG /> LinkedIn
            </a>
            {/* GitHub */}
            <a href="https://github.com/SUMAN-IG" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border text-white/50 text-sm font-medium transition-all duration-300"
              style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(255,255,255,0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = ''; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.boxShadow = ''; }}>
              <GitHubSVG /> GitHub
            </a>
            {/* Email */}
            <a href="mailto:sumanrana6297@gmail.com"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border text-white/50 text-sm font-medium transition-all duration-300"
              style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#e8491a'; e.currentTarget.style.borderColor = 'rgba(232,73,26,0.5)'; e.currentTarget.style.background = 'rgba(232,73,26,0.08)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(232,73,26,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = ''; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.boxShadow = ''; }}>
              ✉️ sumanrana6297@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
