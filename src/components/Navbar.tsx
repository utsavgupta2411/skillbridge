import React, { useState } from 'react';
import { useCareer } from '../context/CareerContext';
import type { PageType } from '../types/career';
import { 
  Compass, 
  LayoutDashboard, 
  SplitSquareVertical, 
  Sparkles, 
  Home, 
  Menu, 
  X, 
  ChevronRight,
  Target
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentPage, setCurrentPage, selectedCareer } = useCareer();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageType; label: string; icon: any; step: number }[] = [
    { id: 'home', label: 'Home', icon: Home, step: 1 },
    { id: 'career', label: 'Career', icon: Compass, step: 2 },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, step: 3 },
    { id: 'skill-gap', label: 'Skill Gap', icon: SplitSquareVertical, step: 4 },
    { id: 'emerging-skills', label: 'Emerging Skills', icon: Sparkles, step: 5 },
  ];

  const handleNavClick = (pageId: PageType) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 cursor-pointer group select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-indigo-400 group-hover:text-cyan-400 transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  SkillBridge<span className="text-indigo-400">.AI</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  SIH Prototype
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">Career Intelligence Platform</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all relative ${
                    isActive
                      ? 'text-white bg-indigo-600/20 border border-indigo-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Active Career Indicator Badge */}
          <div className="hidden lg:flex items-center gap-3">
            <div 
              onClick={() => handleNavClick('career')}
              className="cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-indigo-500/40 transition-colors"
              title="Click to change target career"
            >
              <Target className="w-3.5 h-3.5 text-indigo-400" />
              <div className="text-left">
                <div className="text-[10px] text-slate-400 leading-none">Target Career</div>
                <div className="text-xs font-semibold text-slate-200 leading-tight">
                  {selectedCareer.title}
                </div>
              </div>
              <ChevronRight className="w-3 h-3 text-slate-500" />
            </div>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 text-slate-300 border border-slate-800 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 border-t border-slate-800 bg-slate-950/95 space-y-1">
          <div className="p-3 mb-2 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs">
              <Target className="w-4 h-4 text-indigo-400" />
              <span className="text-slate-400">Career Goal:</span>
              <span className="font-semibold text-slate-200">{selectedCareer.title}</span>
            </div>
            <button 
              onClick={() => handleNavClick('career')}
              className="text-[11px] text-indigo-400 underline font-medium"
            >
              Switch
            </button>
          </div>

          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600/20 text-white border border-indigo-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                <span className="text-xs text-slate-400 font-mono">Step {item.step}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
