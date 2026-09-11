import React, { useRef } from 'react';
import { useCareer } from '../context/CareerContext';
import { HeroVisual } from '../components/HeroVisual';
import { EMERGING_SKILLS } from '../data/mockData';
import { 
  ArrowRight, 
  Sparkles, 
  GraduationCap, 
  Briefcase, 
  BookOpen, 
  Compass, 
  BarChart3, 
  SplitSquareVertical, 
  Cpu, 
  TrendingUp,
  ExternalLink
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { setCurrentPage } = useCareer();
  const emergingSectionRef = useRef<HTMLDivElement>(null);

  const handleScrollToEmerging = () => {
    if (emergingSectionRef.current) {
      emergingSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const steps = [
    {
      number: '01',
      title: 'Choose your career',
      desc: 'Select from high-growth tech domains such as Data Science, AI/ML, Cloud, and Cybersecurity.',
      icon: Compass,
      color: 'from-indigo-500/20 to-indigo-600/10 text-indigo-400 border-indigo-500/30'
    },
    {
      number: '02',
      title: 'Analyze industry demand',
      desc: 'Compare standard college course curricula with real-time enterprise hiring competency standards.',
      icon: BarChart3,
      color: 'from-cyan-500/20 to-cyan-600/10 text-cyan-400 border-cyan-500/30'
    },
    {
      number: '03',
      title: 'Identify your skill gap',
      desc: 'Get an automated breakdown of critical, high-priority, and met competencies with precise gap scores.',
      icon: SplitSquareVertical,
      color: 'from-amber-500/20 to-amber-600/10 text-amber-400 border-amber-500/30'
    },
    {
      number: '04',
      title: 'Discover emerging skills',
      desc: 'Stay ahead of disruption with 5-year growth trajectory forecasts on GenAI, AI Agents, and MLOps.',
      icon: Cpu,
      color: 'from-purple-500/20 to-purple-600/10 text-purple-400 border-purple-500/30'
    }
  ];

  return (
    <div className="space-y-24 py-6">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative text-center pt-8 sm:pt-14 px-4">
        {/* Ambient background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
        
        {/* Mission tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Smart India Hackathon • Problem Solving Initiative</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-tight">
          Bridge the Gap Between <br className="hidden sm:block" />
          <span className="gradient-text">Skills and Industry Demand</span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Discover the skills industries need, identify your skill gaps, and understand the emerging skills shaping tomorrow's jobs.
        </p>

        {/* Hero CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={() => setCurrentPage('career')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center justify-center gap-2 group transition-all"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={handleScrollToEmerging}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 text-slate-200 border border-slate-700 font-medium text-sm transition-all flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span>Explore Emerging Skills</span>
          </button>
        </div>

        {/* Hero Visual Dashboard Pipeline */}
        <div className="mt-8">
          <HeroVisual />
        </div>
      </section>

      {/* ================= THE PROBLEM SECTION ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Current Disconnect
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            The Skill Gap Problem
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Students often learn skills through traditional courses, but industry requirements change rapidly. 
            This creates a gap between the skills students possess and the skills employers demand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Students */}
          <div className="rounded-2xl glass-card p-6 border border-slate-800 relative overflow-hidden group hover:border-indigo-500/40">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-5 border border-indigo-500/20 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Students</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Skills learned may not match current job requirements. Students spend years in academic preparation only to discover essential tooling is outdated upon graduation.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs text-indigo-400 font-medium">
              <span>Mismatched curriculum readiness</span>
            </div>
          </div>

          {/* Card 2: Industry */}
          <div className="rounded-2xl glass-card p-6 border border-slate-800 relative overflow-hidden group hover:border-cyan-500/40">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-5 border border-cyan-500/20 group-hover:scale-110 transition-transform">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Industry</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Companies need rapidly changing technical and professional skills. Enterprise stacks adopt LLMs, cloud-native DevOps, and automation within quarters, not decades.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs text-cyan-400 font-medium">
              <span>Accelerating technological velocity</span>
            </div>
          </div>

          {/* Card 3: Training Programs */}
          <div className="rounded-2xl glass-card p-6 border border-slate-800 relative overflow-hidden group hover:border-purple-500/40">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-5 border border-purple-500/20 group-hover:scale-110 transition-transform">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Training Programs</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Curriculums may not update quickly enough to match emerging demand. Multi-year institutional review cycles lag behind agile hiring and market shifts.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs text-purple-400 font-medium">
              <span>Lagging educational cycles</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS (EXACTLY 4 STEPS) ================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            System Workflow
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-2 mb-3">
            How It Works
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            A frictionless, 4-step intelligence pipeline designed to make any student immediately job-market aware.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 relative hover:border-slate-700 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-mono font-black text-slate-700 group-hover:text-indigo-400 transition-colors">
                      {step.number}
                    </span>
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br border ${step.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Final CTA in How It Works */}
        <div className="mt-12 text-center">
          <button
            onClick={() => setCurrentPage('career')}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all group"
          >
            <span>Start Your Skill Analysis</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* ================= SHORT PREVIEW SECTION OF EMERGING SKILLS ================= */}
      <section ref={emergingSectionRef} className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl glass-panel p-6 sm:p-10 border border-slate-800 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Market Intelligence Preview
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-white mt-1">
                Emerging Technologies Shaping Hiring
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Highest accelerating competencies based on simulated industry forecast models
              </p>
            </div>

            <button
              onClick={() => setCurrentPage('emerging-skills')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-indigo-300 text-xs font-semibold border border-indigo-500/30 transition-all shrink-0"
            >
              <span>View Full Emerging Intelligence</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EMERGING_SKILLS.slice(0, 4).map((skill) => (
              <div
                key={skill.id}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-850 hover:border-indigo-500/30 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-medium text-slate-400">{skill.category}</span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    {skill.growthPercentage}
                  </span>
                </div>
                <h4 className="font-bold text-slate-100 text-sm mb-1">{skill.name}</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 mb-3">{skill.description}</p>
                <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 font-medium">
                  <TrendingUp className="w-3 h-3" />
                  <span>{skill.trendIndicator}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
