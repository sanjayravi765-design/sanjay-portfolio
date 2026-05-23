import React, { useState } from "react";
import Hero from "./components/Hero";
import SkillsGrid from "./components/SkillsGrid";
import Education from "./components/Education";
import InteractivePlayground from "./components/InteractivePlayground";
import CopilotChat from "./components/CopilotChat";
import { Bot, Mail, Phone, Sparkles, Code, Cpu, GraduationCap, Compass, ArrowUpRight } from "lucide-react";

export default function App() {
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);

  // Smooth scroll helper
  const scrollToDemos = () => {
    const section = document.getElementById("demos");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="root-app" className="min-h-screen bg-neutral-950 text-white font-sans antialiased relative selection:bg-emerald-500/30 selection:text-emerald-300">
      
      {/* Decorative Top Ambient Header Banner */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800/40 to-transparent" />

      {/* Global Navigation Header (Apple/Linear style) */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-900/60 bg-neutral-950/70 backdrop-blur-md px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 group">
            <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400 group-hover:text-emerald-300 transition-colors">
              <Code className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-sans font-bold tracking-tight text-white">Sanjay R</span>
              <span className="text-[9px] font-mono font-medium text-emerald-400 bg-emerald-500/10 px-1 py-0.5 rounded border border-emerald-500/20 ml-2 tracking-widest uppercase">
                AI / DS
              </span>
            </div>
          </div>

          {/* Quick Nav Anchors */}
          <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono text-zinc-500 tracking-wider uppercase">
            <button 
              onClick={scrollToDemos} 
              className="hover:text-zinc-300 transition-colors flex items-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" /> Project Sandboxes
            </button>
            <span className="w-1 h-1 bg-zinc-800 rounded-full" />
            <a href="mailto:ravisanjay996@gmail.com" className="hover:text-zinc-300 transition-colors flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Direct Channel
            </a>
          </nav>

          {/* Recruiter Chat Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCopilotOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-1.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700/80 hover:bg-zinc-800/65 text-zinc-300 hover:text-white font-sans font-medium text-[11px] rounded-lg transition active:scale-[0.98] cursor-pointer"
            >
              <span className="absolute top-[-2px] right-[-2px] flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Bot className="w-3.5 h-3.5 text-emerald-400" />
              Chat is Online
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Sections */}
      <main className="space-y-4">
        
        {/* HERO SECTION */}
        <Hero 
          onOpenChat={() => setIsCopilotOpen(true)} 
          onScrollToDemos={scrollToDemos} 
        />

        {/* INTERACTIVE PLAYGROUND (AgroVision & Admissions Agent) */}
        <InteractivePlayground />

        {/* TECHNICAL STACK MATRIX */}
        <SkillsGrid />

        {/* EDUCATION & TIMELINE CHRONOLOGY */}
        <Education />

      </main>

      {/* Minimalist Professional Footer */}
      <footer className="border-t border-zinc-900 px-6 py-12 text-zinc-600 bg-neutral-950 font-sans text-xs mt-24">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <p className="font-semibold text-zinc-400">Sanjay R • AI & Data Science Engineer</p>
            <p className="text-[11px] text-zinc-600">
              Department of Artificial Intelligence | Dhanalakshmi Srinivasan Engineering College (Autonomous)
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[11px] font-mono text-zinc-600">
            <a href="mailto:ravisanjay996@gmail.com" className="hover:text-zinc-400 transition-colors flex items-center gap-1">
              EMAIL <ArrowUpRight className="w-3 h-3" />
            </a>
            <a href="tel:9360948811" className="hover:text-zinc-400 transition-colors flex items-center gap-1">
              CALL <ArrowUpRight className="w-3 h-3" />
            </a>
            <span>PERAMBALUR, INDIA</span>
          </div>
        </div>

        <div className="max-w-5xl mx-auto border-t border-zinc-900/60 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-zinc-700 font-mono">
          <p>© {new Date().getFullYear()} Sanjay R. All rights reserved.</p>
          <p>Designed with meticulous visual hierarchy inspired by Linear, Stripe & Vercel.</p>
        </div>
      </footer>

      {/* Floating Recilot Drawer Overlay */}
      <CopilotChat 
        isOpen={isCopilotOpen} 
        onClose={() => setIsCopilotOpen(false)} 
      />

    </div>
  );
}
