export interface ProblemItem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  subtopic?: string;
  acceptance: string;
  leetcodeUrl?: string;
  gfgUrl?: string;
  companies: string[];
  description: string;
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  constraints: string[];
  approach: string;
  timeComplexity: string;
  spaceComplexity: string;
  code: {
    cpp: string;
    java: string;
    python: string;
    javascript: string;
  };
}

export interface EducatorSheet {
  id: string;
  title: string;
  educator: string;
  tagline: string;
  totalProblems: number;
  bgGradient: string;
  accentColor: string;
  badgeText: string;
  avatarUrl?: string;
  problems: ProblemItem[];
}

export interface CompanyQuestions {
  id: string;
  company: string;
  logo: string;
  tier: string;
  problemCount: number;
  problems: ProblemItem[];
}

export interface DsaPattern {
  id: string;
  number: number;
  name: string;
  description: string;
  whenToUse: string[];
  problems: ProblemItem[];
}

export interface InterviewExperience {
  id: string;
  author: string;
  role: string;
  company: string;
  packageText: string;
  date: string;
  status: 'Offered' | 'Accepted' | 'Rejected';
  rounds: {
    name: string;
    description: string;
    questionsAsked: string[];
  }[];
  advice: string;
}

export interface JobOpening {
  id: string;
  role: string;
  company: string;
  location: string;
  type: string;
  ctc: string;
  postedDate: string;
  experienceLevel: string;
  tags: string[];
  applyUrl: string;
}
