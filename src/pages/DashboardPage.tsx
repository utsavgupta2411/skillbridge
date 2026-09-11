import React from 'react';
import { useCareer } from '../context/CareerContext';
import { SkillReadinessChart } from '../components/SkillReadinessChart';
import { StatusIndicator } from '../components/PriorityBadge';
import { 
  ArrowRight, 
  Layers, 
  UserCheck, 
  Percent, 
  AlertOctagon, 
  Lightbulb, 
  TrendingUp, 
  Sparkles, 
  Compass,
  ArrowUpRight
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { 
    selectedCareer, 
    evaluatedSkills, 
    metrics, 
    setCurrentPage 
  } = useCareer();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      
      {/* ================= PAGE HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Step 3 of 5: Skill Readiness Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Career Goal: <span className="gradient-text">{selectedCareer.title}</span>
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-300">
            Here is your current skill readiness based on industry requirements.
          </p>
        </div>

        {/* Change career quick action */}
        <button
          onClick={() => setCurrentPage('career')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium self-start md:self-auto transition-colors"
        >
          <Compass className="w-4 h-4 text-indigo-400" />
          <span>Change Career Goal</span>
        </button>
      </div>

      {/* ================= 4 TOP SUMMARY CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Industry Skills */}
        <div className="rounded-2xl glass-card p-5 border border-slate-800 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Industry Skills
            </span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold font-mono text-white mb-1">
            {metrics.industrySkillsCount}
          </div>
          <p className="text-xs text-slate-400">
            Critical core skills identified for this role
          </p>
        </div>

        {/* Card 2: Your Skills */}
        <div className="rounded-2xl glass-card p-5 border border-slate-800 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Your Skills
            </span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold font-mono text-white mb-1">
            {metrics.userSkillsCount}
          </div>
          <p className="text-xs text-slate-400">
            Competencies you currently possess (beginner+)
          </p>
        </div>

        {/* Card 3: Skill Match */}
        <div className="rounded-2xl glass-card p-5 border border-slate-800 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Skill Match
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mb-1">
            {metrics.overallMatchPercentage}%
          </div>
          <p className="text-xs text-slate-400">
            Overall alignment with industry benchmark
          </p>
        </div>

        {/* Card 4: Skill Gap */}
        <div className="rounded-2xl glass-card p-5 border border-slate-800 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Skill Gap
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center border border-rose-500/20">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold font-mono text-rose-400 mb-1">
            {metrics.skillGapCount} Skills
          </div>
          <p className="text-xs text-slate-400">
            Important missing or low-proficiency areas
          </p>
        </div>

      </div>

      {/* ================= MAIN CHART & STATUS SECTION ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Skill Readiness Chart (2 Columns) */}
        <div className="lg:col-span-2">
          <SkillReadinessChart skills={evaluatedSkills} />
        </div>

        {/* Skill Status Breakdown (1 Column) */}
        <div className="rounded-2xl glass-card p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white">Skill Status Breakdown</h3>
              <span className="text-xs text-slate-400">{evaluatedSkills.length} Total</span>
            </div>

            <div className="space-y-2.5 overflow-y-auto max-h-[340px] pr-1">
              {evaluatedSkills.map((skill) => (
                <StatusIndicator
                  key={skill.id}
                  name={skill.name}
                  status={skill.status}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{evaluatedSkills.filter(s => s.status === 'Strong').length} Strong</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>{evaluatedSkills.filter(s => s.status === 'Needs Improvement').length} Need Boost</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span>{evaluatedSkills.filter(s => s.status === 'Missing').length} Missing</span>
            </div>
          </div>
        </div>

      </div>

      {/* ================= KEY INSIGHT CARD ================= */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/30 p-6 sm:p-7 relative overflow-hidden shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 shrink-0">
              <Lightbulb className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                AI Diagnostic Insight
              </span>
              <h3 className="text-lg font-bold text-white mt-0.5 mb-1">
                Your biggest opportunity
              </h3>
              <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                “{selectedCareer.biggestOpportunityInsight}”
              </p>
            </div>
          </div>

          <button
            onClick={() => setCurrentPage('skill-gap')}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center gap-2 transition-all shrink-0 self-stretch sm:self-auto justify-center"
          >
            <span>View My Skill Gap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ================= EMERGING SKILLS PREVIEW ================= */}
      <div className="rounded-2xl glass-card p-6 border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Market Trends
            </span>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Emerging Skills Shaping {selectedCareer.title}
            </h3>
            <p className="text-xs text-slate-400">
              Technologies accelerating within modern hiring rounds
            </p>
          </div>

          <button
            onClick={() => setCurrentPage('emerging-skills')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs font-semibold transition-all self-start sm:self-auto"
          >
            <span>View Emerging Skills</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Emerging skills preview cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {selectedCareer.emergingSkillsToWatch.slice(0, 3).map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-200">{item.name}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 font-mono">
                    <TrendingUp className="w-3.5 h-3.5" />
                    ↑
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-3">{item.description}</p>
              </div>

              <div className="pt-2 border-t border-slate-850 flex items-center justify-between text-[11px]">
                <span className="text-indigo-400 font-medium">{item.relevance}</span>
                <ArrowUpRight className="w-3 h-3 text-slate-500" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
