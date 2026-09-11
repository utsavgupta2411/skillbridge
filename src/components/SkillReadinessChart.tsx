import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import type { EvaluatedSkill } from '../types/career';
import { BarChart2, Radio } from 'lucide-react';

interface SkillReadinessChartProps {
  skills: EvaluatedSkill[];
}

export const SkillReadinessChart: React.FC<SkillReadinessChartProps> = ({ skills }) => {
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');

  const chartData = skills.map((s) => ({
    name: s.name,
    'Your Level': s.userScore,
    'Industry Required': s.industryRequired,
    gap: s.gapScore,
    category: s.category,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const userLvl = payload.find((p: any) => p.dataKey === 'Your Level')?.value ?? 0;
      const indLvl = payload.find((p: any) => p.dataKey === 'Industry Required')?.value ?? 0;
      const gap = Math.max(0, indLvl - userLvl);

      return (
        <div className="rounded-xl bg-slate-900/95 border border-slate-700 p-3 shadow-2xl backdrop-blur-md text-xs">
          <p className="font-bold text-slate-100 mb-2 border-b border-slate-800 pb-1 text-sm">{label}</p>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-indigo-300">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />
                Your Skill Level:
              </span>
              <span className="font-bold text-indigo-400 font-mono text-sm">{userLvl}%</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
                Industry Required:
              </span>
              <span className="font-bold text-cyan-400 font-mono text-sm">{indLvl}%</span>
            </div>
            <div className="flex items-center justify-between gap-4 pt-1.5 border-t border-slate-800">
              <span className="text-slate-400">Skill Gap:</span>
              <span className={`font-bold font-mono ${gap > 30 ? 'text-rose-400' : gap > 15 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {gap > 0 ? `-${gap}%` : '0% (Met)'}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-2xl glass-card p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            Skill Readiness Comparison
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Benchmarking your current capabilities directly against hiring baseline demands
          </p>
        </div>

        {/* View mode toggle buttons */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setChartType('bar')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              chartType === 'bar'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            Horizontal Bar
          </button>
          <button
            onClick={() => setChartType('radar')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              chartType === 'radar'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            Radar View
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-80 sm:h-96">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 10, right: 30, left: 40, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} horizontal={false} />
              <XAxis
                type="number"
                domain={[0, 100]}
                unit="%"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />
              <YAxis
                dataKey="name"
                type="category"
                stroke="#64748b"
                tick={{ fill: '#e2e8f0', fontSize: 12, fontWeight: 500 }}
                width={110}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ paddingBottom: 16 }}
                formatter={(value) => <span className="text-xs font-medium text-slate-300">{value}</span>}
              />
              <Bar
                dataKey="Your Level"
                fill="#6366f1"
                radius={[0, 6, 6, 0]}
                barSize={12}
              />
              <Bar
                dataKey="Industry Required"
                fill="#06b6d4"
                radius={[0, 6, 6, 0]}
                barSize={12}
              />
            </BarChart>
          ) : (
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
              <PolarGrid stroke="#334155" opacity={0.5} />
              <PolarAngleAxis
                dataKey="name"
                tick={{ fill: '#cbd5e1', fontSize: 11, fontWeight: 500 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                stroke="#64748b"
                tick={{ fill: '#64748b', fontSize: 10 }}
              />
              <Radar
                name="Your Level"
                dataKey="Your Level"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.4}
              />
              <Radar
                name="Industry Required"
                dataKey="Industry Required"
                stroke="#06b6d4"
                fill="#06b6d4"
                fillOpacity={0.25}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ paddingTop: 16 }}
                formatter={(value) => <span className="text-xs font-medium text-slate-300">{value}</span>}
              />
            </RadarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
          <span>Your current demonstrated skill level</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
          <span>Industry hiring benchmark (Target)</span>
        </span>
      </div>
    </div>
  );
};
