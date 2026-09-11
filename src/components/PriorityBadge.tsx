import React from 'react';
import type { PriorityLevel, SkillStatusCategory } from '../types/career';
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface PriorityBadgeProps {
  priority: PriorityLevel;
  showIcon?: boolean;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, showIcon = true }) => {
  switch (priority) {
    case 'Critical':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
          {showIcon && <AlertCircle className="w-3.5 h-3.5 text-rose-400 animate-pulse" />}
          Critical
        </span>
      );
    case 'High Priority':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          {showIcon && <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />}
          High Priority
        </span>
      );
    case 'Strong':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          {showIcon && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
          Strong
        </span>
      );
  }
};

interface StatusIndicatorProps {
  status: SkillStatusCategory;
  name: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, name }) => {
  switch (status) {
    case 'Strong':
      return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
              ✓
            </span>
            <span className="font-medium text-slate-200">{name}</span>
          </div>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Strong
          </span>
        </div>
      );
    case 'Needs Improvement':
      return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-amber-500/20 hover:border-amber-500/40 transition-colors">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">
              ⚠
            </span>
            <span className="font-medium text-slate-200">{name}</span>
          </div>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Needs Improvement
          </span>
        </div>
      );
    case 'Missing':
      return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-rose-500/20 hover:border-rose-500/40 transition-colors">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs">
              ✕
            </span>
            <span className="font-medium text-slate-200">{name}</span>
          </div>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
            Missing
          </span>
        </div>
      );
  }
};
