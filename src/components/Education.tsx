import React from "react";
import { GraduationCap, Award, BookOpen, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function Education() {
  const highlights = [
    { title: "Theoretical Foundations", detail: "Deep study of Neural Network Optimization, Linear Algebra, and Stochastic Mathematics." },
    { title: "Agent and NLP Systems", detail: "Advanced modeling of recommendation frameworks, prompt engineering routing, and NLP chatbots." },
    { title: "Data Pipeline Architecture", detail: "Designing clean relational databases, ETL queries, and real-time sensor ingestion schemas." },
    { title: "Autonomous Research Scope", detail: "Applied research in deep learning heuristics to detect agronomic leaf diseases (AgroVision project framework)." }
  ];

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto border-b border-zinc-900/40 relative">
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-gradient-to-br from-indigo-500/5 to-transparent blur-3xl rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="space-y-3 mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900/80 border border-zinc-800/50 rounded-full text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
          <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
          Academic Foundations
        </div>
        <h2 className="text-3xl font-sans font-medium tracking-tight text-white">
          Formal Training Chronology
        </h2>
        <p className="text-zinc-500 text-sm max-w-xl">
          Studying the intersections of algorithmic optimization, deep neural pathways, and full-stack software development at top tier institutions.
        </p>
      </div>

      <div className="bg-zinc-950 border border-zinc-900/80 rounded-2xl p-6 sm:p-10 relative overflow-hidden backdrop-blur-md">
        {/* Apple/Vercel style dark grid background */}
        <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800/50 to-transparent" />
        
        <div className="flex flex-col lg:flex-row gap-10 justify-between">
          
          {/* Main Institution Card */}
          <div className="lg:w-[45%] space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                In Progress (B.Tech)
              </span>
              <h3 className="text-2xl font-sans font-medium text-white tracking-tight mt-3">
                Dhanalakshmi Srinivasan Engineering College (Autonomous)
              </h3>
              <p className="text-sm font-sans text-emerald-400/90 font-medium">
                3rd year, B.Tech in Artificial Intelligence & Data Science
              </p>
            </div>

            <div className="space-y-3 text-sm text-zinc-400 font-sans">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-zinc-600" />
                <span>Graduating / Passing Year: 2027 (Enrollment: 2023)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-zinc-600" />
                <span>Perambalur District, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-zinc-600" />
                <span>Autonomous Academic Excellence Tier • Top Rank Scholar</span>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-900">
              <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">
                Institutional Affiliations
              </h4>
              <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                Affiliated with Anna University, Chennai. Highly regarded for its active technical incubation, high-performance specialized server labs, and regular enterprise-partner hackathons.
              </p>
            </div>
          </div>

          {/* Core Curricular Syllabus Highlights */}
          <div className="lg:w-[50%] space-y-6 bg-zinc-900/15 border border-zinc-900 rounded-xl p-6">
            <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-2 mb-2">
              <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
              Specialization Pillars & Lab Focus
            </h4>

            <div className="space-y-4">
              {highlights.map((hlt, hIdx) => (
                <div key={hIdx} className="flex gap-3 group">
                  <div className="mt-1 flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500/80 group-hover:text-emerald-400 transition-colors" />
                  </div>
                  <div>
                    <h5 className="text-sm font-sans font-semibold text-zinc-200 group-hover:text-white transition-colors">
                      {hlt.title}
                    </h5>
                    <p className="text-xs text-zinc-500 font-sans mt-0.5 leading-relaxed">
                      {hlt.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
