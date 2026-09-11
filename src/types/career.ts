export type PageType = 'home' | 'career' | 'dashboard' | 'skill-gap' | 'emerging-skills';

export type SkillLevel = 'none' | 'beginner' | 'intermediate' | 'advanced';

export type DemandLevel = 'Moderate' | 'High' | 'Very High' | 'Critical';

export type PriorityLevel = 'Critical' | 'High Priority' | 'Strong';

export type SkillStatusCategory = 'Strong' | 'Needs Improvement' | 'Missing';

export interface CareerSkill {
  id: string;
  name: string;
  category: string;
  industryRequired: number; // 0 to 100%
  industryDemand: DemandLevel;
  defaultUserLevel: SkillLevel;
  description?: string;
}

export interface Career {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  totalSkillsCount: number;
  skills: CareerSkill[];
  emergingSkillsToWatch: {
    name: string;
    description: string;
    relevance: string;
  }[];
  biggestOpportunityInsight: string;
  careerOutlook: string;
}

export interface EmergingSkill {
  id: string;
  name: string;
  currentDemand: 'Moderate' | 'High' | 'Very High';
  growthPercentage: string;
  trendIndicator: string;
  description: string;
  category: string;
  rank: number;
  applicableCareers: string[];
}

export interface FutureTrendDataPoint {
  year: string;
  generativeAI: number;
  aiAgents: number;
  cloudComputing: number;
  mlops: number;
  cybersecurity: number;
}

export interface EvaluatedSkill extends CareerSkill {
  userLevel: SkillLevel;
  userScore: number; // 0 to 100%
  gapScore: number;  // 0 to 100% (industryRequired - userScore)
  gapLabel: 'Low' | 'Medium' | 'High' | 'Very High';
  status: SkillStatusCategory;
  priority: PriorityLevel;
  focusReason?: string;
}
