import React, { useState } from "react";
import { Brain, Code, Cpu, Layers, Database, ChevronRight, Check } from "lucide-react";
import { SANJAY_SKILLS } from "../data";
import { motion } from "motion/react";

export default function SkillsGrid() {
  const [selectedSkill, setSelectedSkill] = useState<{name: string, desc: string} | null>({
    name: "Artificial Intelligence",
    desc: "Machine Learning models development, agent design paradigms, predictive modeling. Applied deeply to formulate crop pricing and admissions counseling neural networks."
  });

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto border-b border-zinc-900/40 relative">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gradient-to-tr from-emerald-500/5 to-transparent blur-3xl rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="space-y-3 mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900/80 border border-zinc-800/50 rounded-full text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
          <Layers className="w-3.5 h-3.5 text-zinc-400" />
          Technical Stack
        </div>
        <h2 className="text-3xl font-sans font-medium tracking-tight text-white">
          Architectural Core
        </h2>
        <p className="text-zinc-500 text-sm max-w-xl">
          Deeply experienced in scripting mathematical representations, structuring relational models, and designing modern full-stack web products.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Skills Columns */}
        <div className="lg:col-span-2 space-y-8">
          {SANJAY_SKILLS.map((cat, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-zinc-400 font-mono text-xs uppercase tracking-widest pl-1">
                {cat.category}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cat.items.map((skill, sIdx) => {
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <div
                      key={sIdx}
                      onClick={() => setSelectedSkill({ name: skill.name, desc: skill.desc })}
                      className={`group relative p-4 rounded-xl border flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                        isSelected 
                          ? "bg-zinc-900/60 border-zinc-700/80 shadow-[0_4px_20px_rgba(255,255,255,0.02)]" 
                          : "bg-zinc-950 border-zinc-900/80 hover:bg-zinc-900/25 hover:border-zinc-800"
                      }`}
                    >
                      {/* Skill Label */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-sans font-medium text-zinc-200 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-zinc-500 bg-zinc-900/40 px-1.5 py-0.5 rounded border border-zinc-800/40">
                            {skill.level}%
                          </span>
                        </div>
                      </div>

                      {/* Spark Line for Skill Level */}
                      <div className="w-full h-1 bg-zinc-900/80 rounded-full mt-4 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-1000 ease-out" 
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Skill Detail Panel (Stripe-style explanation card) */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-zinc-950 border border-zinc-900/80 p-6 rounded-2xl flex flex-col justify-between min-h-[350px] relative overflow-hidden backdrop-blur-md">
            {/* Visual background lines */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-zinc-900/20 rounded-full blur-2xl border border-zinc-800/10 pointer-events-none" />

            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400">
                  <Brain className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-sans font-medium text-white uppercase tracking-wider">
                  Field Application Case
                </h4>
              </div>

              {selectedSkill ? (
                <div className="space-y-4">
                  <h5 className="text-lg font-sans font-medium text-white">
                    {selectedSkill.name}
                  </h5>
                  <p className="text-zinc-400 text-sm font-sans leading-relaxed">
                    {selectedSkill.desc}
                  </p>
                  
                  <div className="pt-4 border-t border-zinc-900 space-y-2 text-xs font-mono text-zinc-500">
                    <p className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Multi-tiered testing checked
                    </p>
                    <p className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Operationalized in demo below
                    </p>
                  </div>
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center text-zinc-500">
                  <p className="text-sm">Click any technology slot to audit its live architectural application details</p>
                </div>
              )}
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-900 text-[11px] font-mono text-zinc-500">
              Audited against DSMC Autonomous AI-curricula requirements.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
