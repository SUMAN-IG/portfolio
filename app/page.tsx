import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import Navbar from '@/components/Navbar';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    /* transparent — the fixed body gradient shows through */
    <main className="text-white min-h-screen relative w-full">
      <Navbar />
      <div className="relative w-full">
        <ScrollyCanvas />
        <Overlay />
      </div>
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Resume />
      <Contact />
      <footer className="py-12 pb-24 text-center text-white/30 text-sm border-t border-white/[0.06]">
        <p>© {new Date().getFullYear()} Suman Rana. Built with Next.js &amp; Framer Motion.</p>
      </footer>
    </main>
  );
}
