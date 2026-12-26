export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type ProblemStatus = 'unsolved' | 'in_progress' | 'solved' | 'revision';

export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface ApproachInfo {
  name: string;
  intuition: string;
  algorithm: string;
  timeComplexity: string;
  spaceComplexity: string;
  whySuboptimal?: string;
}

export interface VisualDryRunStep {
  stepNumber: number;
  state: string;
  action: string;
  explanation: string;
}

export interface VisualDryRun {
  sampleInput: string;
  steps: VisualDryRunStep[];
  finalOutput: string;
}

export interface CodeSolutions {
  cpp: string;
  java: string;
  python: string;
  javascript: string;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  category: string;
  subCategory: string;
  summary: string;
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  constraints: string[];
  companies: string[];
  tags: string[];
  sheet: ('a2z' | 'sde-75' | 'top-150' | 'faang' | 'patterns-40')[];
  leetcodeUrl?: string;
  tufArticleUrl?: string;
  defaultStarterCode: {
    python: string;
    cpp: string;
    java: string;
    javascript: string;
  };
  sampleTestCases: TestCase[];
  prebakedAnalysis?: {
    summary: string;
    keyObservations: string[];
    approaches: ApproachInfo[];
    visualDryRun: VisualDryRun;
    codeSolutions: CodeSolutions;
    edgeCases: string[];
    interviewTips: string[];
  };
}

export interface SubCategory {
  id: string;
  title: string;
  description?: string;
  problems: Problem[];
}

export interface Category {
  id: string;
  number: number;
  title: string;
  tagline: string;
  iconName: string;
  color: string;
  subCategories: SubCategory[];
}

export interface UserProblemState {
  status: ProblemStatus;
  isBookmarked: boolean;
  notes: string;
  lastAttemptedAt?: string;
  userCode?: Record<string, string>;
}

export interface AlgorithmicPattern {
  id: string;
  title: string;
  category: string;
  whenToUse: string[];
  keyDataStructures: string[];
  timeComplexity: string;
  spaceComplexity: string;
  templateCode: {
    language: string;
    code: string;
  };
  sampleProblems: string[];
  proTip: string;
}
