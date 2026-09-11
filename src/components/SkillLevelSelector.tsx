import React from 'react';
import type { SkillLevel } from '../types/career';

interface SkillLevelSelectorProps {
  skillName: string;
  category?: string;
  industryDemand?: string;
  currentLevel: SkillLevel;
  onChange: (level: SkillLevel) => void;
}

export const SkillLevelSelector: React.FC<SkillLevelSelectorProps> = ({
  skillName,
  category,
  industryDemand,
  currentLevel,
  onChange,
}) => {
  const options: { level: SkillLevel; label: string; desc: string }[] = [
    { level: 'none', label: 'None', desc: 'No prior exposure' },
    { level: 'beginner', label: 'Beginner', desc: 'Basics & concepts' },
    { level: 'intermediate', label: 'Intermediate', desc: 'Practical projects' },
    { level: 'advanced', label: 'Advanced', desc: 'Production mastery' },
  ];

  return (
    <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-slate-100 text-base">{skillName}</h4>
            {industryDemand && (
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {industryDemand} Demand
              </span>
            )}
          </div>
          {category && <p className="text-xs text-slate-400 mt-0.5">{category}</p>}
        </div>

        <div className="text-xs text-slate-400">
          Selected: <span className="font-semibold text-indigo-400 capitalize">{currentLevel}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {options.map((opt) => {
          const isSelected = currentLevel === opt.level;
          return (
            <button
              key={opt.level}
              type="button"
              onClick={() => onChange(opt.level)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all text-center border ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-500/25 ring-2 ring-indigo-400/40'
                  : 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
              }`}
            >
              <div className="font-semibold">{opt.label}</div>
              <div className={`text-[10px] mt-0.5 truncate ${isSelected ? 'text-indigo-100' : 'text-slate-500'}`}>
                {opt.desc}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
