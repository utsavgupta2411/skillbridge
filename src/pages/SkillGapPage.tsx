import React from 'react';
import { useCareer } from '../context/CareerContext';
import { PriorityBadge } from '../components/PriorityBadge';
import { 
  Sparkles, 
  ArrowRight, 
  Target, 
  Compass,
  Flame
} from 'lucide-react';

export const SkillGapPage: React.FC = () => {
  const { 
    selectedCareer, 
    evaluatedSkills, 
    metrics, 
    criticalSkills, 
    highPrioritySkills, 
    strongSkills, 
    top3FocusSkills,
    setCurrentPage 
  } = useCareer();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      
      {/* ================= PAGE HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Step 4 of 5: Gap Decomposition</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Your Skill Gap Analysis
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-300">
            Understand exactly which skills you need to improve to become job-ready for{' '}
            <span className="text-indigo-400 font-semibold">{selectedCareer.title}</span>.
          </p>
        </div>

        <button
          onClick={() => setCurrentPage('career')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium self-start md:self-auto transition-colors"
        >
          <Compass className="w-4 h-4 text-indigo-400" />
          <span>Switch Career</span>
        </button>
      </div>

      {/* ================= SKILL GAP VISUALIZATION ================= */}
      <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-slate-800 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-400" />
              Overall Competency Gap Index
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Aggregated readiness across all evaluated technical domains
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-xs text-slate-400">Total Residual Gap</div>
              <div className="text-2xl font-extrabold font-mono text-rose-400">
                {metrics.overallGapPercentage}%
              </div>
            </div>
          </div>
        </div>

        {/* Large Visual Comparison Bars */}
        <div className="space-y-4">
          
          {/* Industry Requirement 100% */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
              <span className="text-slate-300 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
                Industry Benchmark Target
              </span>
              <span className="font-mono text-cyan-400">100% Required Competency</span>
            </div>
            <div className="h-5 w-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-0.5">
              <div className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-lg w-full transition-all duration-500 shadow-sm shadow-cyan-500/30" />
            </div>
          </div>

          {/* Your Current Level */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
              <span className="text-slate-300 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 inline-block" />
                Your Demonstrated Level
              </span>
              <span className="font-mono text-indigo-400">{metrics.overallMatchPercentage}% Achieved</span>
            </div>
            <div className="h-5 w-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-lg transition-all duration-500 shadow-sm shadow-indigo-500/30"
                style={{ width: `${Math.max(5, metrics.overallMatchPercentage)}%` }}
              />
            </div>
          </div>

          {/* Residual Gap Bar */}
          <div>
            <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
              <span className="text-slate-300 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
                Net Industry Gap To Bridge
              </span>
              <span className="font-mono text-rose-400">{metrics.overallGapPercentage}% Unmet Gap</span>
            </div>
            <div className="h-5 w-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-0.5">
              <div 
                className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-lg transition-all duration-500 shadow-sm shadow-rose-500/30"
                style={{ width: `${Math.max(5, metrics.overallGapPercentage)}%` }}
              />
            </div>
          </div>

        </div>

        {/* Legend Summary */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
          <span>
            Identified {metrics.skillGapCount} skills with actionable development opportunities
          </span>
          <span className="font-mono text-indigo-300">
            Readiness Score: {metrics.overallMatchPercentage} / 100
          </span>
        </div>
      </div>

      {/* ================= DETAILED SKILL GAP TABLE ================= */}
      <div className="rounded-3xl glass-card border border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white">Competency Matrix</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Granular breakdown comparing personal abilities, hiring importance, and prioritization
          </p>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950/80 text-xs uppercase font-semibold text-slate-400 border-b border-slate-800">
              <tr>
                <th className="px-6 py-3.5">Skill</th>
                <th className="px-6 py-3.5">Your Level</th>
                <th className="px-6 py-3.5">Industry Demand</th>
                <th className="px-6 py-3.5">Gap</th>
                <th className="px-6 py-3.5">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {evaluatedSkills.map((skill) => {
                return (
                  <tr 
                    key={skill.id}
                    className="hover:bg-slate-850/50 transition-colors"
                  >
                    {/* Skill Name & Category */}
                    <td className="px-6 py-4">
                      <div className="font-bold text-white">{skill.name}</div>
                      <div className="text-xs text-slate-400">{skill.category}</div>
                    </td>

                    {/* Your Level */}
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                        skill.userLevel === 'advanced'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : skill.userLevel === 'intermediate'
                          ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
                          : skill.userLevel === 'beginner'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                      }`}>
                        {skill.userLevel}
                      </span>
                    </td>

                    {/* Industry Demand */}
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold ${
                        skill.industryDemand === 'Very High' || skill.industryDemand === 'Critical'
                          ? 'text-cyan-400'
                          : 'text-slate-300'
                      }`}>
                        {skill.industryDemand}
                      </span>
                      <div className="text-[11px] text-slate-400">{skill.industryRequired}% Target</div>
                    </td>

                    {/* Gap */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono text-xs font-bold ${
                          skill.gapLabel === 'Very High' || skill.gapLabel === 'High'
                            ? 'text-rose-400'
                            : skill.gapLabel === 'Medium'
                            ? 'text-amber-400'
                            : 'text-emerald-400'
                        }`}>
                          {skill.gapLabel}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          ({skill.gapScore > 0 ? `-${skill.gapScore}%` : '0%'})
                        </span>
                      </div>
                    </td>

                    {/* Priority */}
                    <td className="px-6 py-4">
                      <PriorityBadge priority={skill.priority} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= PRIORITY SECTION (3 GROUPS) ================= */}
      <div>
        <div className="mb-6">
          <h3 className="text-xl font-extrabold text-white">Skill Prioritization Groups</h3>
          <p className="text-xs text-slate-400 mt-1">
            Segmented by urgency of market demand and current competence deficit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 🔴 Critical */}
          <div className="rounded-2xl bg-rose-950/20 border border-rose-500/30 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-rose-500/20">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                  <h4 className="font-bold text-rose-300 text-base">Critical</h4>
                </div>
                <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                  {criticalSkills.length}
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-4">
                Highly demanded by recruiters but missing or unexposed.
              </p>

              <div className="space-y-2">
                {criticalSkills.length > 0 ? (
                  criticalSkills.map((s) => (
                    <div key={s.id} className="p-2.5 rounded-xl bg-slate-900/90 border border-rose-900/40 text-xs">
                      <div className="flex items-center justify-between font-bold text-white mb-0.5">
                        <span>{s.name}</span>
                        <span className="text-rose-400 font-mono">-{s.gapScore}% gap</span>
                      </div>
                      <div className="text-[11px] text-slate-400">{s.industryDemand} Demand</div>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-slate-400 italic p-3 text-center">
                    No critical gaps identified! Great baseline.
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-rose-500/20 text-[11px] text-rose-300/80 font-medium">
              Must upskill before interviewing
            </div>
          </div>

          {/* 🟠 High Priority */}
          <div className="rounded-2xl bg-amber-950/20 border border-amber-500/30 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-amber-500/20">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <h4 className="font-bold text-amber-300 text-base">High Priority</h4>
                </div>
                <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  {highPrioritySkills.length}
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-4">
                Foundations exist but need significant project improvement.
              </p>

              <div className="space-y-2">
                {highPrioritySkills.length > 0 ? (
                  highPrioritySkills.map((s) => (
                    <div key={s.id} className="p-2.5 rounded-xl bg-slate-900/90 border border-amber-900/40 text-xs">
                      <div className="flex items-center justify-between font-bold text-white mb-0.5">
                        <span>{s.name}</span>
                        <span className="text-amber-400 font-mono">-{s.gapScore}% gap</span>
                      </div>
                      <div className="text-[11px] text-slate-400">Level: {s.userLevel}</div>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-slate-400 italic p-3 text-center">
                    No high-priority gaps remaining.
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-amber-500/20 text-[11px] text-amber-300/80 font-medium">
              Elevate from theory to applied projects
            </div>
          </div>

          {/* 🟢 Strong */}
          <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-500/20">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <h4 className="font-bold text-emerald-300 text-base">Strong</h4>
                </div>
                <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  {strongSkills.length}
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-4">
                You already meet or exceed current industry hiring expectations.
              </p>

              <div className="space-y-2">
                {strongSkills.length > 0 ? (
                  strongSkills.map((s) => (
                    <div key={s.id} className="p-2.5 rounded-xl bg-slate-900/90 border border-emerald-900/40 text-xs">
                      <div className="flex items-center justify-between font-bold text-white mb-0.5">
                        <span>{s.name}</span>
                        <span className="text-emerald-400 font-mono">✓ Ready</span>
                      </div>
                      <div className="text-[11px] text-slate-400">Proficiency: {s.userScore}%</div>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-slate-400 italic p-3 text-center">
                    Keep practicing to achieve strong status.
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-emerald-500/20 text-[11px] text-emerald-300/80 font-medium">
              Maintain and showcase in portfolio
            </div>
          </div>

        </div>
      </div>

      {/* ================= RECOMMENDED FOCUS (TOP 3 SKILLS TO DEVELOP) ================= */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-500/40 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            <Flame className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">
              Recommended Focus: Your Top 3 Skills to Develop
            </h3>
            <p className="text-xs text-slate-300">
              Immediate high-impact focus areas derived from demand urgency and personal readiness delta
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {top3FocusSkills.map((skill, index) => (
            <div
              key={skill.id}
              className="p-5 rounded-2xl bg-slate-950/80 border border-indigo-500/20 flex flex-col justify-between relative group hover:border-indigo-500/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-7 h-7 rounded-lg bg-indigo-600/30 text-indigo-300 flex items-center justify-center font-bold text-xs font-mono">
                    #{index + 1}
                  </span>
                  <PriorityBadge priority={skill.priority} showIcon={false} />
                </div>

                <h4 className="text-base font-bold text-white mb-1">{skill.name}</h4>
                <p className="text-xs text-slate-400 mb-3">{skill.category}</p>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 mb-4">
                  <span className="font-semibold text-indigo-300">Why Focus: </span>
                  {skill.focusReason}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Current Level: <strong className="text-slate-200 capitalize">{skill.userLevel}</strong></span>
                <span className="text-cyan-400 font-bold font-mono">Target: {skill.industryRequired}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA to Next Page (Emerging Skills) */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            Now that your current gaps are identified, discover which future technologies will disrupt hiring next.
          </p>

          <button
            onClick={() => setCurrentPage('emerging-skills')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center justify-center gap-2 transition-all group"
          >
            <span>Explore Emerging Skills</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

    </div>
  );
};
