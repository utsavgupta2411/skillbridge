import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import { CAREERS } from '../data/mockData';
import { SkillLevelSelector } from '../components/SkillLevelSelector';
import { 
  BrainCircuit, 
  BarChart3, 
  Bot, 
  Code2, 
  ShieldAlert, 
  Cloud, 
  Check, 
  ArrowRight, 
  Layers, 
  Sparkles,
  SlidersHorizontal,
  RotateCcw
} from 'lucide-react';

export const CareerSelectionPage: React.FC = () => {
  const { 
    selectedCareer, 
    setSelectedCareerId, 
    userSkills, 
    setUserSkillLevel, 
    resetSkillsToDefaults, 
    setCurrentPage 
  } = useCareer();

  const [activeCareerId, setActiveCareerId] = useState<string>(selectedCareer.id);

  // Icon resolver
  const getCareerIcon = (iconName: string) => {
    switch (iconName) {
      case 'BrainCircuit': return BrainCircuit;
      case 'BarChart3': return BarChart3;
      case 'Bot': return Bot;
      case 'Code2': return Code2;
      case 'ShieldAlert': return ShieldAlert;
      case 'Cloud': return Cloud;
      default: return BrainCircuit;
    }
  };

  const handleSelectCareer = (careerId: string) => {
    setActiveCareerId(careerId);
    setSelectedCareerId(careerId);
  };

  const handleContinue = () => {
    if (!activeCareerId) return;
    setCurrentPage('dashboard');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      
      {/* Header section */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Step 2 of 5: Career Intelligence Mapping</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Choose Your Career Path
        </h1>
        <p className="mt-2 text-base text-slate-300">
          Select a career to understand the skills currently demanded by industry.
        </p>
      </div>

      {/* Career Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CAREERS.map((career) => {
          const Icon = getCareerIcon(career.icon);
          const isSelected = activeCareerId === career.id;

          return (
            <div
              key={career.id}
              onClick={() => handleSelectCareer(career.id)}
              className={`rounded-2xl p-6 cursor-pointer transition-all duration-200 flex flex-col justify-between relative border ${
                isSelected
                  ? 'bg-slate-900 border-indigo-500 ring-2 ring-indigo-500/50 shadow-xl shadow-indigo-500/15'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
              }`}
            >
              {/* Selected corner checkmark badge */}
              {isSelected && (
                <span className="absolute top-4 right-4 w-6 h-6 rounded-full bg-indigo-500 text-white flex items-center justify-center shadow-md">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}

              <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                  isSelected
                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-white mb-1.5">{career.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {career.shortDescription}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs py-3 border-t border-slate-800/80 mb-4">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-slate-400" />
                    Key Identified Skills
                  </span>
                  <span className="font-bold text-slate-200 font-mono">
                    {career.skills.length} core competencies
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectCareer(career.id);
                  }}
                  className={`w-full py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-2 border ${
                    isSelected
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white border-transparent shadow-sm'
                      : 'bg-slate-950/60 hover:bg-slate-800 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span>{isSelected ? 'Selected Path' : 'Select Career'}</span>
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= OPTIONAL CURRENT SKILLS ASSESSMENT ================= */}
      {selectedCareer && (
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-indigo-400" />
                <h3 className="text-xl font-bold text-white">
                  Rate Your Current Skill Level: {selectedCareer.title}
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Tell us where you stand in the key competencies for this path. This calibrates your personalized dashboard and gap report.
              </p>
            </div>

            <button
              type="button"
              onClick={resetSkillsToDefaults}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 self-start sm:self-auto transition-colors"
              title="Reset to typical starting benchmark"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset to Defaults</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedCareer.skills.map((skill) => (
              <SkillLevelSelector
                key={skill.id}
                skillName={skill.name}
                category={skill.category}
                industryDemand={skill.industryDemand}
                currentLevel={userSkills[skill.id] || skill.defaultUserLevel}
                onChange={(lvl) => setUserSkillLevel(skill.id, lvl)}
              />
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              <span className="text-slate-200 font-semibold">{selectedCareer.title}</span> selected with{' '}
              <span className="text-indigo-400 font-semibold">{selectedCareer.skills.length} evaluated skills</span>.
            </div>

            <button
              type="button"
              onClick={handleContinue}
              disabled={!activeCareerId}
              className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all ${
                activeCareerId
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 hover:shadow-indigo-600/50 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <span>Continue to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
