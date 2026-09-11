import React from 'react';
import { useCareer } from '../context/CareerContext';
import { EMERGING_SKILLS } from '../data/mockData';
import { FutureDemandChart } from '../components/FutureDemandChart';
import { 
  Sparkles, 
  Award, 
  Compass, 
  ArrowRight, 
  RotateCcw, 
  Zap, 
  Cpu, 
  Target
} from 'lucide-react';

export const EmergingSkillsPage: React.FC = () => {
  const { selectedCareer, setCurrentPage } = useCareer();

  const rankings = [
    { rank: 1, name: 'Generative AI', growth: 'Very High Growth', tag: '+82%', desc: 'Foundation models, multi-modal reasoning, and enterprise Copilots' },
    { rank: 2, name: 'AI Agents', growth: 'Very High Growth', tag: '+74%', desc: 'Autonomous tool-calling agents and complex workflow orchestration' },
    { rank: 3, name: 'LLM Engineering', growth: 'High Growth', tag: '+68%', desc: 'Fine-tuning, RAG architectures, and vector embeddings' },
    { rank: 4, name: 'MLOps', growth: 'High Growth', tag: '+61%', desc: 'Continuous model deployment, telemetry, and automated evaluation' },
    { rank: 5, name: 'Cloud Computing', growth: 'High Growth', tag: '+45%', desc: 'Distributed cloud-native infrastructure, serverless compute, and microservices' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      
      {/* ================= PAGE HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Step 5 of 5: Future Demand Intelligence</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Emerging Skills & Future Demand
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-300">
            Discover the technologies and skills whose demand is growing in the job market.
          </p>
        </div>

        {/* Selected career badge */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs self-start md:self-auto">
          <Target className="w-4 h-4 text-indigo-400" />
          <span className="text-slate-400">Context:</span>
          <span className="font-semibold text-white">{selectedCareer.title}</span>
        </div>
      </div>

      {/* ================= PERSONALIZED INSIGHT: SKILLS YOU SHOULD WATCH ================= */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950/70 via-purple-950/40 to-slate-900 border border-indigo-500/40 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 mb-6 border-b border-indigo-500/20">
          <div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-bold text-white">
                Skills you should watch for <span className="text-cyan-400">{selectedCareer.title}</span>
              </h2>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Custom forecast based on how {selectedCareer.title} roles are evolving across industry job descriptions.
            </p>
          </div>

          <button
            onClick={() => setCurrentPage('career')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-indigo-300 border border-indigo-500/30 text-xs font-semibold self-start md:self-auto transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Switch Career Context</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {selectedCareer.emergingSkillsToWatch.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-950/80 border border-indigo-500/20 hover:border-cyan-400/40 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-mono font-bold">
                  0{idx + 1}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {item.relevance}
                </span>
              </div>
              <h3 className="font-bold text-white text-sm mb-1">{item.name}</h3>
              <p className="text-xs text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 5-YEAR FUTURE DEMAND CHART ================= */}
      <div>
        <FutureDemandChart />
      </div>

      {/* ================= 8 EMERGING SKILLS CARDS ================= */}
      <div>
        <div className="mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            High-Velocity Industry Competencies
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Breakdown of 8 major transformative skills with current demand and multi-sector adoption rates
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EMERGING_SKILLS.map((skill) => (
            <div
              key={skill.id}
              className="rounded-2xl glass-card p-5 border border-slate-800 flex flex-col justify-between group hover:border-indigo-500/40"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold text-slate-400">{skill.category}</span>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {skill.growthPercentage}
                  </span>
                </div>

                <h4 className="text-base font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {skill.name}
                </h4>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {skill.description}
                </p>
              </div>

              <div>
                <div className="pt-3 border-t border-slate-800/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Current Demand:</span>
                    <span className="font-semibold text-cyan-400">{skill.currentDemand}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Trend:</span>
                    <span className="font-semibold text-emerald-400">{skill.trendIndicator}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= EMERGING SKILL RANKING ================= */}
      <div className="rounded-3xl glass-card p-6 sm:p-8 border border-slate-800">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Emerging Skill Ranking</h3>
            <p className="text-xs text-slate-400">
              Highest compound annual acceleration rate across tech job openings
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {rankings.map((item) => (
            <div
              key={item.rank}
              className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all"
            >
              <div className="flex items-center gap-3.5">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs font-mono shrink-0 ${
                  item.rank === 1
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : item.rank === 2
                    ? 'bg-slate-700 text-slate-200'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  #{item.rank}
                </span>
                <div>
                  <h4 className="font-bold text-white text-sm">{item.name}</h4>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:self-center">
                <span className="text-xs font-semibold text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                  {item.growth}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                  {item.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= FLOW COMPLETION SUMMARY & QUICK RETURN ================= */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
          <Sparkles className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-white">
          Full Pipeline Analysis Completed!
        </h3>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          You've navigated through career selection, readiness dashboard, skill gap quantification, and future market demand.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
          >
            <span>Return to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setCurrentPage('career')}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4 text-indigo-400" />
            <span>Analyze Another Career</span>
          </button>
        </div>
      </div>

    </div>
  );
};
