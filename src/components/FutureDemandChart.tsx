import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { FUTURE_TREND_DATA } from '../data/mockData';
import { TrendingUp, Info } from 'lucide-react';

export const FutureDemandChart: React.FC = () => {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl bg-slate-900/95 border border-slate-700 p-3 shadow-2xl backdrop-blur-md text-xs">
          <p className="font-bold text-slate-100 mb-2 border-b border-slate-800 pb-1">
            Year {label} Demand Projection Index
          </p>
          <div className="space-y-1">
            {payload.map((entry: any, index: number) => (
              <div key={`item-${index}`} className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-1.5" style={{ color: entry.color }}>
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: entry.color }} />
                  {entry.name}:
                </span>
                <span className="font-mono font-bold text-slate-200">{entry.value} / 100</span>
              </div>
            ))}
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
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              5-Year Tech Growth Trajectory (2024–2028)
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Projected market adoption and hiring demand index over the next half decade
          </p>
        </div>

        {/* Clear simulation label as requested */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 self-start sm:self-auto">
          <Info className="w-3.5 h-3.5 text-indigo-400" />
          <span>Prototype / Simulated Industry Trend Data</span>
        </div>
      </div>

      <div className="w-full h-80 sm:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={FUTURE_TREND_DATA}
            margin={{ top: 10, right: 30, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
            <XAxis
              dataKey="year"
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
            />
            <YAxis
              domain={[20, 100]}
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              unit=" pts"
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              wrapperStyle={{ paddingBottom: 16 }}
              formatter={(value) => <span className="text-xs font-medium text-slate-300">{value}</span>}
            />
            <Line
              type="monotone"
              dataKey="generativeAI"
              name="Generative AI"
              stroke="#818cf8"
              strokeWidth={3}
              dot={{ r: 4, fill: '#818cf8' }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="aiAgents"
              name="AI Agents"
              stroke="#38bdf8"
              strokeWidth={3}
              dot={{ r: 4, fill: '#38bdf8' }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="cloudComputing"
              name="Cloud Computing"
              stroke="#a855f7"
              strokeWidth={2.5}
              strokeDasharray="4 2"
              dot={{ r: 3, fill: '#a855f7' }}
            />
            <Line
              type="monotone"
              dataKey="mlops"
              name="MLOps"
              stroke="#f59e0b"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#f59e0b' }}
            />
            <Line
              type="monotone"
              dataKey="cybersecurity"
              name="Cybersecurity"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ r: 3, fill: '#10b981' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <span className="text-slate-200 font-medium">Methodology Note:</span> Values represent synthetic normalized demand indices (0–100) combining job postings, curriculum updates, and enterprise AI transformation spending forecasts.
        </div>
      </div>
    </div>
  );
};
