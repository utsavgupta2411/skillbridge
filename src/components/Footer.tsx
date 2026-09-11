import React from 'react';
import { useCareer } from '../context/CareerContext';
import type { PageType } from '../types/career';
import { Sparkles, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentPage } = useCareer();

  const steps: { id: PageType; label: string }[] = [
    { id: 'home', label: '1. Home' },
    { id: 'career', label: '2. Career Selection' },
    { id: 'dashboard', label: '3. Dashboard' },
    { id: 'skill-gap', label: '4. Skill Gap' },
    { id: 'emerging-skills', label: '5. Emerging Skills' },
  ];

  return (
    <footer className="mt-20 border-t border-slate-800/80 bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-900">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span className="font-extrabold text-base tracking-tight text-white">
                SkillBridge<span className="text-indigo-400">AI</span>
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-900 text-slate-400 border border-slate-800">
                Working Prototype
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-lg leading-relaxed">
              Addressing: <span className="text-slate-300 font-medium">“Challenges in aligning skill development programs with industry requirements and emerging job market demands.”</span>
            </p>
          </div>

          {/* Quick Flow Navigation */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {steps.map((s, idx) => (
              <React.Fragment key={s.id}>
                <button
                  onClick={() => setCurrentPage(s.id)}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-400 hover:text-indigo-300 hover:bg-slate-850 border border-slate-800 transition-colors"
                >
                  {s.label}
                </button>
                {idx < steps.length - 1 && (
                  <ArrowRight className="w-3 h-3 text-slate-700 hidden sm:inline" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 SkillBridge AI — Prototype Demonstration. Designed for Hackathon presentation.</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-indigo-400">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              Flow: Home → Career → Dashboard → Skill Gap → Emerging Skills
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
