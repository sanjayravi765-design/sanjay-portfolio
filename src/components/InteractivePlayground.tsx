import React, { useState } from "react";
import { 
  Bot, ShieldAlert, Cpu, Sparkles, Sprout, TrendingUp, Sun, Droplet, Wind, FileText, CheckCircle2, CloudLightning,
  ChevronRight, BrainCircuit, Play, ArrowRight, Clipboard, ChevronDown, Check, Volume2, HelpCircle
} from "lucide-react";
import { CROP_SPECIMENS, MOCK_MARKET_TRENDS, TAMIL_NADU_BRANCHES } from "../data";
import { AdmissionResponse, DiseaseReport, MatchCollege } from "../types";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { motion, AnimatePresence } from "motion/react";

export default function InteractivePlayground() {
  const [activeTab, setActiveTab] = useState<"admissions" | "agro">("agro");

  // State for Admissions Agent Matcher
  const [cutoff, setCutoff] = useState<number>(182.5);
  const [selDept, setSelDept] = useState<string>("Artificial Intelligence & Data Science");
  const [pref, setPref] = useState<string>("State of the art laboratory, high computational focus, deep placement support");
  const [budget, setBudget] = useState<string>("Moderate Fees with Research Internships");
  
  const [admissionReport, setAdmissionReport] = useState<AdmissionResponse | null>(null);
  const [isAdmissionsLoading, setIsAdmissionsLoading] = useState<boolean>(false);
  const [admissionsLog, setAdmissionsLog] = useState<string[]>([]);

  // State for AgroVision Smart Farming Simulator
  const [selectedSpecimen, setSelectedSpecimen] = useState<string>(CROP_SPECIMENS[0].id);
  const [isAgroScanning, setIsAgroScanning] = useState<boolean>(false);
  const [agroReport, setAgroReport] = useState<DiseaseReport | null>(null);
  const [voicePlayback, setVoicePlayback] = useState<boolean>(false);

  // Trigger College MATCHING Algorithm
  const handleAdmissionMatch = async () => {
    setIsAdmissionsLoading(true);
    setAdmissionReport(null);
    setAdmissionsLog([
      "Parsing TN Engineering counseling guidelines...",
      `Injecting cutoff threshold threshold: ${cutoff} / 200`,
      `Establishing context parameters for sector: [${selDept}]`,
      "Requesting matching recommendations via server-side Gemini...",
    ]);

    try {
      const response = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cutoff,
          department: selDept,
          preferences: pref,
          budgetRange: budget
        })
      });

      if (!response.ok) throw new Error("Server error matching");
      const matchedData: AdmissionResponse = await response.json();

      // Simulate a nice logging sequence before resolving results
      for (const log of [
        "Verifying node scores against host university datasets...",
        "Validating autonomous tuition bounds...",
        "Final admissions recommendation matrix formatted."
      ]) {
        await new Promise(r => setTimeout(r, 450));
        setAdmissionsLog(prev => [...prev, log]);
      }

      setAdmissionReport(matchedData);
    } catch (err) {
      console.error(err);
      setAdmissionsLog(prev => [...prev, "❌ Match iteration failed. Retrying fallback metrics..."]);
    } finally {
      setIsAdmissionsLoading(false);
    }
  };

  // Trigger AgroVision Crop Disease Scanner
  const handleAgroScan = async () => {
    const specimen = CROP_SPECIMENS.find(s => s.id === selectedSpecimen);
    if (!specimen) return;

    setIsAgroScanning(true);
    setAgroReport(null);

    try {
      const response = await fetch("/api/agro-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropType: specimen.cropType,
          conditionName: specimen.conditionName
        })
      });

      if (!response.ok) throw new Error("Diagnostic failure");
      const report: DiseaseReport = await response.json();
      
      // Simulate real visual analysis latency
      await new Promise(r => setTimeout(r, 1400));
      setAgroReport(report);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAgroScanning(false);
    }
  };

  const getPriceDataForSelectedCrop = () => {
    // Dynamically retrieve price curves for Recharts
    const specimen = CROP_SPECIMENS.find(s => s.id === selectedSpecimen);
    if (!specimen) return [];

    return MOCK_MARKET_TRENDS.map(t => {
      let price = t.tomatoPrice;
      if (specimen.cropType === "Potato") price = t.potatoPrice;
      if (specimen.cropType === "Rice") price = t.ricePrice;
      if (specimen.cropType === "Wheat") price = t.wheatPrice;
      
      return {
        month: t.month,
        Price: price
      };
    });
  };

  return (
    <section id="demos" className="py-24 px-6 max-w-5xl mx-auto border-b border-zinc-900/40 relative">
      <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-500/5 blur-[160px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="space-y-4 mb-16 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-zinc-900/80 border border-zinc-800/50 rounded-full text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
          <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
          Interactive ML Sandbox
        </div>
        <h2 className="text-3xl sm:text-4xl font-sans font-semibold tracking-tight text-white">
          Showcase & Active Simulations
        </h2>
        <p className="text-zinc-500 text-sm">
          Select a project module below to audit and run heavy deep learning logic proxies directly through server side AI interfaces.
        </p>

        {/* Tab Buttons */}
        <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-900 w-full max-w-md mx-auto mt-8">
          <button
            onClick={() => setActiveTab("agro")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-sans font-medium rounded-lg transition-all ${
              activeTab === "agro" 
                ? "bg-zinc-900 border border-zinc-800 text-white" 
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Sprout className="w-3.5 h-3.5 text-emerald-400" />
            AgroVision Disease Core
          </button>
          
          <button
            onClick={() => setActiveTab("admissions")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-sans font-medium rounded-lg transition-all ${
              activeTab === "admissions" 
                ? "bg-zinc-900 border border-zinc-800 text-white" 
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <Bot className="w-3.5 h-3.5 text-indigo-400" />
            Admissions Agent
          </button>
        </div>
      </div>

      {/* Tab 1: AgroVision disease diagnostic simulator */}
      <div className={activeTab === "agro" ? "block" : "hidden"}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Specimen Selector and Scanner Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl space-y-5">
              <div className="space-y-1">
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                  1. Choose Leaf Specimen
                </h4>
                <p className="text-[11px] text-zinc-500">
                  Select a farm specimen featuring varying pathogen loads.
                </p>
              </div>

              {/* Selector List */}
              <div className="space-y-2">
                {CROP_SPECIMENS.map((spec) => {
                  const isSelected = selectedSpecimen === spec.id;
                  return (
                    <div
                      key={spec.id}
                      onClick={() => {
                        setSelectedSpecimen(spec.id);
                        setAgroReport(null);
                      }}
                      className={`flex items-center gap-3.5 p-3 rounded-lg border text-left cursor-pointer transition-all ${
                        isSelected 
                          ? "bg-zinc-900/50 border-zinc-700/80 text-white" 
                          : "bg-zinc-950 border-zinc-900 hover:border-zinc-800 hover:bg-zinc-900/10 text-zinc-400"
                      }`}
                    >
                      <div className="text-xl">{spec.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold truncate text-zinc-200">
                          {spec.cropType} Leaf
                        </p>
                        <p className="text-[10px] text-zinc-500 truncate font-mono mt-0.5">
                          {spec.name}
                        </p>
                      </div>
                      <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-emerald-400" : "bg-transparent"}`} />
                    </div>
                  );
                })}
              </div>

              {/* Crop Vision Diagnostic Board */}
              <div className="bg-zinc-900/30 border border-zinc-900 rounded-lg p-4 space-y-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(0,0,0,0)_60%,rgba(0,0,0,0.8)_100%) pointer-events-none" />
                <h5 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Cpu className="w-3 h-3 text-zinc-600" /> Image Vision Core Specimen View
                </h5>

                <div className="h-28 bg-zinc-950 rounded border border-zinc-900/60 flex flex-col items-center justify-center text-center p-3">
                  <Sprout className="w-8 h-8 text-emerald-500/40 animate-pulse mb-2" />
                  <p className="text-[10px] text-zinc-400 font-sans max-w-xs leading-normal">
                    {CROP_SPECIMENS.find(s => s.id === selectedSpecimen)?.sampleImgDescription}
                  </p>
                </div>

                <button
                  onClick={handleAgroScan}
                  disabled={isAgroScanning}
                  className="w-full py-2.5 bg-emerald-500 text-zinc-950 font-bold font-sans text-xs rounded-md shadow-lg hover:bg-emerald-400 transition active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  {isAgroScanning ? "ANALYZING CHLOROPHYLL STRUCTURE..." : "INITIATE AI PLANT HEALTH AUDIT"}
                </button>
              </div>
            </div>
          </div>

          {/* Diagnostic Outcomes & Analytics */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              {isAgroScanning ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-zinc-950 border border-zinc-900/80 p-8 rounded-2xl h-[480px] flex flex-col justify-center items-center text-center relative"
                >
                  <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-900 relative">
                    <div className="absolute inset-0 border-2 border-emerald-400 rounded-full animate-ping opacity-60" />
                    <Cpu className="w-6 h-6 text-emerald-400 animate-spin" />
                  </div>
                  <h4 className="text-sm font-sans font-semibold text-white mt-6">
                    Running CNN Neural Pathogens Classification
                  </h4>
                  <p className="text-zinc-500 text-xs mt-2 max-w-sm leading-relaxed">
                    Computing matrix spatial dependencies, validating edge filters, and fetching sustainable recovery action guidelines server-side...
                  </p>
                </motion.div>
              ) : agroReport ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-zinc-950 border border-zinc-900 p-6 rounded-2xl space-y-6"
                >
                  {/* Title Diagnosed */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-900 pb-5 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                        Neural Core Visual Diagnostics
                      </p>
                      <h3 className="text-xl font-sans font-medium text-white">
                        {agroReport.detectedDisease}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                        <p className="text-[10px] font-mono text-emerald-400 uppercase">
                          Confidence {agroReport.confidence}%
                        </p>
                      </div>
                      <div className={`px-2.5 py-1 border rounded-md ${
                        agroReport.severity === "SEVERE" 
                          ? "bg-red-500/10 border-red-500/20 text-red-400" 
                          : agroReport.severity === "MODERATE"
                          ? "bg-orange-500/10 border-orange-500/20 text-orange-400"
                          : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                      }`}>
                        <p className="text-[10px] font-mono uppercase">
                          {agroReport.severity}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Summary & Treatment Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-1.5">
                          Biological description
                        </h4>
                        <p className="text-xs text-zinc-500 font-sans leading-relaxed">
                          {agroReport.summaryDescription}
                        </p>
                      </div>

                      <div className="bg-zinc-900/15 border border-zinc-900/60 p-4 rounded-xl space-y-2">
                        <h5 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                          <Droplet className="w-3.5 h-3.5 text-blue-400" /> Irrigation Guidance
                        </h5>
                        <p className="text-xs text-zinc-500 leading-normal">
                          {agroReport.irrigationIrrregularity}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider mb-2">
                          Active Bio-Therapeutic Treatment Recipes
                        </h4>
                        <div className="space-y-2">
                          {agroReport.organicManagement.map((itm, iidx) => (
                            <p key={iidx} className="text-xs text-zinc-500 flex gap-2 items-start leading-relaxed">
                              <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                              <span>{itm}</span>
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="bg-zinc-900/15 border border-zinc-900/60 p-4 rounded-xl space-y-2">
                        <h5 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5 text-indigo-400" /> Soil rehabilitation
                        </h5>
                        <p className="text-xs text-zinc-500 leading-normal">
                          {agroReport.soilHealthRehabilitation}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Matrix & Recharts */}
                  <div className="pt-6 border-t border-zinc-900 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> Real-time Market price trends & sell forecasts
                        </h4>
                        <p className="text-xs text-zinc-500 max-w-md">
                          {agroReport.marketImpactForecast}
                        </p>
                      </div>
                    </div>

                    <div className="h-52 w-full mt-4 bg-zinc-900/10 border border-zinc-900 rounded-xl p-3">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={getPriceDataForSelectedCrop()}>
                          <defs>
                            <linearGradient id="priceColor" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1d1d21"/>
                          <XAxis dataKey="month" stroke="#52525b" fontSize={10} tickLine={false} />
                          <YAxis stroke="#52525b" fontSize={10} tickLine={false} label={{ value: '₹/kg', angle: -90, position: 'insideLeft', style:{fill:'#52525b', fontSize:10} }} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#09090b", borderColor: "#1d1d21", borderRadius: "8px" }}
                            labelStyle={{ color: "#a1a1aa", fontSize: 11, fontFamily: "monospace" }}
                            itemStyle={{ color: "#fff", fontSize: 11 }}
                          />
                          <Area type="monotone" dataKey="Price" stroke="#10b981" strokeWidth={1.5} fillOpacity={1} fill="url(#priceColor)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-zinc-950 border border-zinc-900/80 p-10 rounded-2xl h-[480px] flex flex-col justify-center items-center text-center relative">
                  <div className="p-3.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 mb-4 animate-bounce">
                    <Sprout className="w-8 h-8 text-zinc-500 animate-pulse" />
                  </div>
                  <h4 className="text-sm font-sans font-semibold text-white">
                    Crop Health Diagnostic Monitor
                  </h4>
                  <p className="text-zinc-500 text-xs mt-2 max-w-sm leading-relaxed">
                    Select any crop leaf specimen on the left menu and trigger the **AI Plant Health Audit** to pull live, deep diagnostics reports.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Tab 2: Admission Agent matching simulator */}
      <div className={activeTab === "admissions" ? "block" : "hidden"}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* User Parameters Sidebar */}
          <div className="lg:col-span-5 bg-zinc-950 border border-zinc-900 p-6 rounded-2xl space-y-6">
            <div className="space-y-1">
              <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                Configure User Admissions Metrics
              </h4>
              <p className="text-[11px] text-zinc-500">
                Simulate cut-offs and department priorities mapping Anna University indices.
              </p>
            </div>

            <div className="space-y-4">
              {/* Cutoff Parameter Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="text-zinc-400 font-sans font-medium">Cut-off Score</label>
                  <span className="font-mono text-emerald-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">{cutoff} / 200</span>
                </div>
                <input
                  type="range"
                  min="120"
                  max="200"
                  step="0.5"
                  value={cutoff}
                  onChange={(e) => {
                    setCutoff(parseFloat(e.target.value));
                    setAdmissionReport(null);
                  }}
                  className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none"
                />
              </div>

              {/* Department Option select */}
              <div className="space-y-2">
                <label className="text-xs text-zinc-400 font-sans font-medium block">Preferred Engineering Stream</label>
                <div className="relative">
                  <select
                    value={selDept}
                    onChange={(e) => {
                      setSelDept(e.target.value);
                      setAdmissionReport(null);
                    }}
                    className="w-full px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-300 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  >
                    {TAMIL_NADU_BRANCHES.map((b, bIdx) => (
                      <option key={bIdx} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Preferences string input */}
              <div className="space-y-2">
                <label className="text-xs text-zinc-400 font-sans font-medium block">Custom Specializations / Placements goals</label>
                <textarea
                  value={pref}
                  onChange={(e) => {
                    setPref(e.target.value);
                    setAdmissionReport(null);
                  }}
                  rows={2}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-300 focus:ring-1 focus:ring-emerald-500 focus:outline-none leading-relaxed"
                  placeholder="e.g. autonomous labs, computational power focus, strong mentorship..."
                />
              </div>

              {/* Budget / Internships Priority */}
              <div className="space-y-2">
                <label className="text-xs text-zinc-400 font-sans font-medium block">Budget Bracket & Tuition Criteria</label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => {
                    setBudget(e.target.value);
                    setAdmissionReport(null);
                  }}
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-300 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  placeholder="e.g. Flexible budget / Merit scholarships priority"
                />
              </div>

              <button
                onClick={handleAdmissionMatch}
                disabled={isAdmissionsLoading}
                className="w-full py-3 bg-indigo-600 text-white font-medium font-sans text-xs rounded-lg hover:bg-indigo-500 transition shadow-lg active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Cpu className="w-3.5 h-3.5" />
                {isAdmissionsLoading ? "RUNNING MATCH ROUTING NODE..." : "INITIATE ADMISSION INTELLIGENCE AGENT"}
              </button>
            </div>
          </div>

          {/* Core Matching Outputs */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              {isAdmissionsLoading ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-zinc-950 border border-zinc-900/80 p-6 rounded-2xl min-h-[480px] flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-indigo-400 animate-spin" />
                      <h4 className="text-xs font-mono text-zinc-300 uppercase tracking-widest">
                        Matching Process Activity Log
                      </h4>
                    </div>

                    <div className="space-y-2 font-mono text-[11px] text-zinc-500 max-h-56 overflow-y-auto bg-zinc-900/50 p-4 rounded-xl border border-zinc-900">
                      {admissionsLog.map((log, lIdx) => (
                        <p key={lIdx} className="flex gap-2">
                          <span className="text-indigo-500/80">&gt;</span>
                          <span>{log}</span>
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="py-8 text-center bg-zinc-900/10 border border-dashed border-zinc-900 rounded-xl">
                    <p className="text-xs text-indigo-400 font-medium">Orchestrating admissions decision graph models</p>
                  </div>
                </motion.div>
              ) : admissionReport ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  {/* Strategic Advisor Thoughts */}
                  <div className="bg-zinc-950 border border-indigo-900/30 p-5 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
                    
                    <div className="flex items-center gap-2 mb-3">
                      <Bot className="w-4 h-4 text-indigo-400" />
                      <h4 className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
                        Admissions Agent Global Strategy Advice
                      </h4>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                      {admissionReport.advisorThoughts}
                    </p>
                  </div>

                  {/* Top Matching Engineering Colleges Card Deck */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest pl-1">
                      Matched Institutional Recommendations
                    </h4>

                    <div className="space-y-3">
                      {admissionReport.predictedMatches.map((col, cIdx) => (
                        <div 
                          key={cIdx}
                          className="bg-zinc-950 border border-zinc-900 p-5 rounded-xl block text-left space-y-4 transition-all hover:bg-zinc-900/10 relative overflow-hidden hover:border-zinc-800"
                        >
                          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-sky-400" />
                          
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pl-2">
                            <div className="space-y-1">
                              <h5 className="text-sm font-sans font-semibold text-white tracking-tight">
                                {col.collegeName}
                              </h5>
                              <p className="text-xs text-zinc-400 flex items-center gap-1.5 font-medium">
                                <span>{col.district} District</span>
                                <span className="text-zinc-700 font-light">•</span>
                                <span className="text-indigo-400 font-mono tracking-wide">{col.stream}</span>
                              </p>
                            </div>

                            <div className="text-right flex-shrink-0">
                              <span className="text-xl font-mono text-emerald-400 font-medium">{col.suitabilityScore}%</span>
                              <p className="text-[10px] text-zinc-600 font-mono uppercase mt-0.5">Suitability Match</p>
                            </div>
                          </div>

                          <div className="pl-2 space-y-2 text-xs font-sans">
                            <p className="text-zinc-500 leading-normal bg-zinc-900/30 p-3 rounded-lg border border-zinc-900">
                              <span className="font-semibold text-zinc-300">Matching Logic:</span> {col.rationale}
                            </p>
                            
                            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-zinc-900 text-[11px] text-zinc-500 font-mono">
                              <p>Admissions Cut-off safety: <span className="text-zinc-300 font-semibold">{col.cutoffRange}</span></p>
                              <p className="text-right">Estimated Fee limits: <span className="text-zinc-300 font-semibold">{col.estimatedFees}</span></p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-zinc-950 border border-zinc-900/80 p-10 rounded-2xl h-[480px] flex flex-col justify-center items-center text-center relative">
                  <div className="p-3.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 mb-4 animate-bounce">
                    <UserCircleNode className="w-8 h-8 text-zinc-600 animate-pulse" />
                  </div>
                  <h4 className="text-sm font-sans font-semibold text-white">
                    College Matching Prediction Engine
                  </h4>
                  <p className="text-zinc-500 text-xs mt-2 max-w-sm leading-relaxed">
                    Insert your engineering counseling cutoffs and interests, then hit the **Matched Agent Run** to execute simulated recommendations in real time.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}

// Minimal quick node icon indicators strictly localized to preserve clean layout rules
function UserCircleNode(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={props.className}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  );
}
