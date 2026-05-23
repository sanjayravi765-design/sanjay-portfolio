import React from "react";
import { Brain, Bot, Sparkles, Mail, Phone, MapPin, ArrowRight, ArrowUpRight, Zap, GraduationCap } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onOpenChat: () => void;
  onScrollToDemos: () => void;
}

export default function Hero({ onOpenChat, onScrollToDemos }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center px-6 py-20 text-white overflow-hidden border-b border-zinc-900/40 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))]">
      {/* Dynamic Background Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0d_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25" />

      {/* Decorative Light Glow Lines */}
      <div className="absolute top-0 left-1/4 w-[500px] h-48 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-48 bg-blue-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center">
        {/* Availability Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900/80 border border-zinc-800/60 rounded-full text-xs font-mono text-zinc-400 backdrop-blur-md mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Currently developing in Perambalur, TN • Open to Research/Dev Careers
        </motion.div>

        {/* Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-4 max-w-4xl"
        >
          <div className="flex items-center justify-center gap-2 text-emerald-400 text-sm font-semibold tracking-wider uppercase">
            <Sparkles className="w-4 h-4" />
            <span>Operationalizing Machine Intelligence</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-medium tracking-tight bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Sanjay R
          </h1>
          
          <p className="text-xl sm:text-2xl font-light text-zinc-400 text-center max-w-2xl mx-auto font-sans leading-relaxed">
            Artificial Intelligence Engineer
          </p>
        </motion.div>

        {/* Professional Bio Rewritten */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg text-zinc-400 font-sans font-light max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          I design robust neural architectures, automated chatbot recommender workflows, and computer-vision deep learning systems. Focusing on translating data pipelines into high-fidelity agricultural and educational products.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 w-full justify-center max-w-md"
        >
          <button
            onClick={onScrollToDemos}
            className="group flex items-center justify-center gap-2 px-6 py-3 bg-white text-zinc-950 font-medium font-sans text-sm rounded-lg hover:bg-zinc-100 transition duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.1)] active:scale-[0.98]"
          >
            Launch Core Interactive AI Demos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={onOpenChat}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white font-medium font-sans text-sm rounded-lg hover:bg-zinc-800/80 transition duration-300 active:scale-[0.98]"
          >
            <Bot className="w-4 h-4 text-emerald-400" />
            Query Copilot AI Assistant
          </button>
        </motion.div>

        {/* Quick Contact & Education Strip Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full mt-20 text-left border border-zinc-900/80 bg-zinc-950/60 p-6 rounded-2xl backdrop-blur-md max-w-4xl"
        >
          {/* Quick Contact Info */}
          <div className="flex border-b md:border-b-0 md:border-r border-zinc-900 pb-4 md:pb-0 md:pr-6 gap-3 items-start group">
            <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-emerald-400 group-hover:bg-zinc-800/30 transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Permanent Email</p>
              <a href="mailto:ravisanjay996@gmail.com" className="text-sm font-sans font-medium text-zinc-300 hover:text-white flex items-center gap-1 mt-0.5">
                ravisanjay996@gmail.com
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          <div className="flex border-b md:border-b-0 md:border-r border-zinc-900 py-4 md:py-0 md:px-6 gap-3 items-start group">
            <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-sky-400 group-hover:bg-zinc-800/30 transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Direct Telephone</p>
              <a href="tel:9360948811" className="text-sm font-sans font-medium text-zinc-300 hover:text-white flex items-center gap-1 mt-0.5">
                +91 9360948811
                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          <div className="flex pt-4 md:pt-0 md:pl-6 gap-3 items-start">
            <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Academic Base</p>
              <p className="text-sm font-sans font-medium text-zinc-300 mt-0.5">
                B.Tech (AI & DS) • DSMC Autonomous
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-red-400" /> Perambalur, Tamil Nadu 
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
