import React from 'react';
import { CareerProvider, useCareer } from './context/CareerContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CareerSelectionPage } from './pages/CareerSelectionPage';
import { DashboardPage } from './pages/DashboardPage';
import { SkillGapPage } from './pages/SkillGapPage';
import { EmergingSkillsPage } from './pages/EmergingSkillsPage';

const AppContent: React.FC = () => {
  const { currentPage } = useCareer();

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Dynamic top navigation */}
      <Navbar />

      {/* Main flow page content */}
      <main className="flex-1">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'career' && <CareerSelectionPage />}
        {currentPage === 'dashboard' && <DashboardPage />}
        {currentPage === 'skill-gap' && <SkillGapPage />}
        {currentPage === 'emerging-skills' && <EmergingSkillsPage />}
      </main>

      {/* Prototype footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <CareerProvider>
      <AppContent />
    </CareerProvider>
  );
}
