import React from 'react';
import { Sparkles, ArrowRight, TrendingUp, AlertCircle, CheckCircle2, Cpu } from 'lucide-react';

export const HeroVisual: React.FC = () => {
  return (
    <div className="relative w-full max-w-4xl mx-auto my-8">
      {/* Background ambient glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 rounded-3xl blur-2xl opacity-60" />

      {/* Main Container Card */}
      <div className="relative rounded-2xl glass-panel p-5 sm:p-7 border border-slate-800/80 shadow-2xl shadow-indigo-950/40">
        
        {/* Header telemetry bar */}
        <div className="flex flex-wrap items-center justify-between pb-4 mb-6 border-b border-slate-800/80 gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
              Real-Time Alignment Pipeline
            </span>
            <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-mono">
              AI Engine v2.4
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="hidden sm:inline">Data Model:</span>
            <span className="text-slate-200 font-mono bg-slate-900/80 px-2 py-1 rounded border border-slate-800">
              Tech & Analytics 2025-2028
            </span>
          </div>
        </div>

        {/* 4 Connected Pipeline Stages */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          
          {/* STAGE 1: Student Skills */}
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 relative group hover:border-indigo-500/50 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">
                Stage 1
              </span>
              <span className="p-1 rounded bg-indigo-500/10 text-indigo-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-100 mb-1">Student Skills</h4>
            <p className="text-[11px] text-slate-400 mb-3">Self-assessed course abilities</p>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Python</span>
                  <span className="font-semibold text-emerald-400">80%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-[80%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">SQL Basics</span>
                  <span className="font-semibold text-amber-400">50%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full w-[50%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Generative AI</span>
                  <span className="font-semibold text-rose-400">20%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500 rounded-full w-[20%]" />
                </div>
              </div>
            </div>

            <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 items-center justify-center text-slate-400">
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          {/* STAGE 2: Industry Demand */}
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 relative group hover:border-cyan-500/50 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">
                Stage 2
              </span>
              <span className="p-1 rounded bg-cyan-500/10 text-cyan-400">
                <Cpu className="w-3.5 h-3.5" />
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-100 mb-1">Industry Demand</h4>
            <p className="text-[11px] text-slate-400 mb-3">Recruiting requirements</p>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Python Mastery</span>
                  <span className="font-semibold text-cyan-400">90%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full w-[90%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Production SQL</span>
                  <span className="font-semibold text-cyan-400">85%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full w-[85%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">GenAI & LLMs</span>
                  <span className="font-semibold text-cyan-400">80%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full w-[80%]" />
                </div>
              </div>
            </div>

            <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 items-center justify-center text-slate-400">
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          {/* STAGE 3: Skill Gap */}
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 relative group hover:border-amber-500/50 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                Stage 3
              </span>
              <span className="p-1 rounded bg-amber-500/10 text-amber-400">
                <AlertCircle className="w-3.5 h-3.5" />
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-100 mb-1">Skill Gap</h4>
            <p className="text-[11px] text-slate-400 mb-3">Automated delta analysis</p>

            <div className="space-y-2">
              <div className="flex items-center justify-between p-1.5 rounded bg-slate-950/60 border border-slate-800 text-[11px]">
                <span className="text-slate-300">Python</span>
                <span className="text-emerald-400 font-semibold font-mono">-10% (Low)</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded bg-slate-950/60 border border-slate-800 text-[11px]">
                <span className="text-slate-300">SQL</span>
                <span className="text-amber-400 font-semibold font-mono">-35% (High)</span>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded bg-rose-950/30 border border-rose-900/40 text-[11px]">
                <span className="text-slate-200 font-medium">Gen AI</span>
                <span className="text-rose-400 font-bold font-mono">-60% (Critical)</span>
              </div>
            </div>

            <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 items-center justify-center text-slate-400">
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          {/* STAGE 4: Future Skills */}
          <div className="rounded-xl bg-gradient-to-br from-indigo-950/60 to-purple-950/40 border border-indigo-500/30 p-4 relative group hover:border-indigo-400 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-purple-300 uppercase tracking-wider">
                Stage 4
              </span>
              <span className="p-1 rounded bg-purple-500/20 text-purple-300">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
            </div>
            <h4 className="text-sm font-bold text-white mb-1">Future Skills</h4>
            <p className="text-[11px] text-slate-400 mb-3">Emerging market trends</p>

            <div className="space-y-2">
              <div className="p-1.5 rounded bg-slate-900/80 border border-indigo-500/20 flex items-center justify-between text-[11px]">
                <span className="text-slate-200 font-medium">Gen AI</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> +82%
                </span>
              </div>
              <div className="p-1.5 rounded bg-slate-900/80 border border-indigo-500/20 flex items-center justify-between text-[11px]">
                <span className="text-slate-200 font-medium">AI Agents</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> +74%
                </span>
              </div>
              <div className="p-1.5 rounded bg-slate-900/80 border border-indigo-500/20 flex items-center justify-between text-[11px]">
                <span className="text-slate-200 font-medium">MLOps</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> +61%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom banner note */}
        <div className="mt-5 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <span className="flex items-center gap-1.5 text-indigo-300">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
            End-to-end alignment from student curriculum to 2028 market demands
          </span>
          <span className="text-[11px] text-slate-400 font-mono">
            Interactive Analysis Architecture
          </span>
        </div>

      </div>
    </div>
  );
};
