import type { Metadata } from 'next'
import './globals.css'
import Preloader from '@/components/Preloader'

export const metadata: Metadata = {
  title: 'Suman Rana — AI/ML Engineer & Agent Developer',
  description: 'CS undergrad building at the intersection of LLMs, agentic AI, and real-world automation. LangChain, AutoGen, RAG, multi-agent systems.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <meta name="theme-color" content="#1a0a0a" />
      </head>
      <body className="antialiased text-white min-h-screen selection:bg-[#e8491a]/25 selection:text-white">
        {/* Preloader — renders on top of everything, fades out after 1.8s */}
        <Preloader />
        {children}
      </body>
    </html>
  )
}
