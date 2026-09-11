import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { 
  Career, 
  EvaluatedSkill, 
  PageType, 
  SkillLevel 
} from '../types/career';
import { CAREERS, SKILL_LEVEL_SCORES } from '../data/mockData';

interface DashboardMetrics {
  industrySkillsCount: number;
  userSkillsCount: number;
  overallMatchPercentage: number;
  skillGapCount: number;
  overallGapPercentage: number;
}

interface CareerContextType {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  selectedCareer: Career;
  setSelectedCareerId: (careerId: string) => void;
  userSkills: Record<string, SkillLevel>;
  setUserSkillLevel: (skillId: string, level: SkillLevel) => void;
  resetSkillsToDefaults: () => void;
  evaluatedSkills: EvaluatedSkill[];
  metrics: DashboardMetrics;
  criticalSkills: EvaluatedSkill[];
  highPrioritySkills: EvaluatedSkill[];
  strongSkills: EvaluatedSkill[];
  top3FocusSkills: EvaluatedSkill[];
}

const CareerContext = createContext<CareerContextType | undefined>(undefined);

const STORAGE_CAREER_KEY = 'skillbridge_career_id';
const STORAGE_SKILLS_KEY = 'skillbridge_user_skills';

export const CareerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPageState] = useState<PageType>('home');

  const setCurrentPage = (page: PageType) => {
    setCurrentPageState(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [selectedCareerId, setSelectedCareerIdState] = useState<string>(() => {
    return localStorage.getItem(STORAGE_CAREER_KEY) || 'data-scientist';
  });

  const selectedCareer = useMemo(() => {
    return CAREERS.find((c) => c.id === selectedCareerId) || CAREERS[0];
  }, [selectedCareerId]);

  // Initial user skill state based on career defaults or local storage
  const [userSkills, setUserSkills] = useState<Record<string, SkillLevel>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SKILLS_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    const initial: Record<string, SkillLevel> = {};
    selectedCareer.skills.forEach((s) => {
      initial[s.id] = s.defaultUserLevel;
    });
    return initial;
  });

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CAREER_KEY, selectedCareerId);
      localStorage.setItem(STORAGE_SKILLS_KEY, JSON.stringify(userSkills));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [selectedCareerId, userSkills]);

  const setSelectedCareerId = (careerId: string) => {
    setSelectedCareerIdState(careerId);
    const targetCareer = CAREERS.find((c) => c.id === careerId) || CAREERS[0];
    
    // Seed new career's default skills if not yet rated
    setUserSkills((prev) => {
      const next = { ...prev };
      targetCareer.skills.forEach((s) => {
        if (!next[s.id]) {
          next[s.id] = s.defaultUserLevel;
        }
      });
      return next;
    });
  };

  const setUserSkillLevel = (skillId: string, level: SkillLevel) => {
    setUserSkills((prev) => ({
      ...prev,
      [skillId]: level,
    }));
  };

  const resetSkillsToDefaults = () => {
    const fresh: Record<string, SkillLevel> = {};
    selectedCareer.skills.forEach((s) => {
      fresh[s.id] = s.defaultUserLevel;
    });
    setUserSkills(fresh);
  };

  // Evaluate skills dynamically based on user selections
  const evaluatedSkills: EvaluatedSkill[] = useMemo(() => {
    return selectedCareer.skills.map((skill) => {
      const userLevel = userSkills[skill.id] || skill.defaultUserLevel;
      const userScore = SKILL_LEVEL_SCORES[userLevel] ?? 0;
      const industryRequired = skill.industryRequired;
      const gapScore = Math.max(0, industryRequired - userScore);

      let status: EvaluatedSkill['status'];
      if (userScore >= industryRequired - 10) {
        status = 'Strong';
      } else if (userLevel === 'none' || userScore <= 35) {
        status = 'Missing';
      } else {
        status = 'Needs Improvement';
      }

      let priority: EvaluatedSkill['priority'];
      if (
        (skill.industryDemand === 'Very High' || skill.industryDemand === 'Critical') &&
        (userLevel === 'none' || userScore <= 35)
      ) {
        priority = 'Critical';
      } else if (gapScore >= 25 || userLevel === 'beginner') {
        priority = 'High Priority';
      } else {
        priority = 'Strong';
      }

      let gapLabel: EvaluatedSkill['gapLabel'];
      if (gapScore <= 10) gapLabel = 'Low';
      else if (gapScore <= 25) gapLabel = 'Medium';
      else if (gapScore <= 45) gapLabel = 'High';
      else gapLabel = 'Very High';

      let focusReason = 'High industry demand with opportunities for advancement.';
      if (priority === 'Critical') {
        focusReason = 'High industry demand + large personal skill gap.';
      } else if (priority === 'High Priority') {
        focusReason = 'Core capability requiring proficiency boost for job-readiness.';
      } else {
        focusReason = 'Meets or exceeds current baseline industry expectations.';
      }

      return {
        ...skill,
        userLevel,
        userScore,
        gapScore,
        gapLabel,
        status,
        priority,
        focusReason,
      };
    });
  }, [selectedCareer, userSkills]);

  // Priority groupings
  const criticalSkills = useMemo(() => {
    return evaluatedSkills.filter((s) => s.priority === 'Critical');
  }, [evaluatedSkills]);

  const highPrioritySkills = useMemo(() => {
    return evaluatedSkills.filter((s) => s.priority === 'High Priority');
  }, [evaluatedSkills]);

  const strongSkills = useMemo(() => {
    return evaluatedSkills.filter((s) => s.priority === 'Strong');
  }, [evaluatedSkills]);

  // Top 3 Focus skills: prioritized by gapScore and demand
  const top3FocusSkills = useMemo(() => {
    const sorted = [...evaluatedSkills].sort((a, b) => {
      // Sort critical first, then high priority
      const priorityWeights = { 'Critical': 3, 'High Priority': 2, 'Strong': 1 };
      const weightDiff = priorityWeights[b.priority] - priorityWeights[a.priority];
      if (weightDiff !== 0) return weightDiff;
      return b.gapScore - a.gapScore;
    });
    return sorted.slice(0, 3);
  }, [evaluatedSkills]);

  // Dashboard summary metrics
  const metrics: DashboardMetrics = useMemo(() => {
    const totalRequired = selectedCareer.skills.reduce((acc, s) => acc + s.industryRequired, 0);
    const totalUser = evaluatedSkills.reduce((acc, s) => acc + s.userScore, 0);
    
    const overallMatchPercentage = totalRequired > 0 
      ? Math.min(100, Math.round((totalUser / totalRequired) * 100))
      : 0;

    const userSkillsCount = evaluatedSkills.filter((s) => s.userLevel !== 'none').length;
    const skillGapCount = evaluatedSkills.filter((s) => s.status !== 'Strong').length;
    const overallGapPercentage = Math.max(0, 100 - overallMatchPercentage);

    return {
      industrySkillsCount: selectedCareer.totalSkillsCount,
      userSkillsCount,
      overallMatchPercentage,
      skillGapCount,
      overallGapPercentage,
    };
  }, [selectedCareer, evaluatedSkills]);

  return (
    <CareerContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        selectedCareer,
        setSelectedCareerId,
        userSkills,
        setUserSkillLevel,
        resetSkillsToDefaults,
        evaluatedSkills,
        metrics,
        criticalSkills,
        highPrioritySkills,
        strongSkills,
        top3FocusSkills,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => {
  const context = useContext(CareerContext);
  if (!context) {
    throw new Error('useCareer must be used within a CareerProvider');
  }
  return context;
};
