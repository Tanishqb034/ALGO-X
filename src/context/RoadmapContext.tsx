import React, { createContext, useContext, useState, useEffect } from 'react';
import { Problem, ProblemStatus, UserProblemState } from '../types/dsa';
import { ALL_PROBLEMS } from '../data/roadmapData';

interface RoadmapContextType {
  problemStates: Record<string, UserProblemState>;
  setProblemStatus: (problemId: string, status: ProblemStatus) => void;
  toggleBookmark: (problemId: string) => void;
  saveProblemNote: (problemId: string, notes: string) => void;
  saveUserCode: (problemId: string, language: string, code: string) => void;
  stats: {
    total: number;
    solved: number;
    inProgress: number;
    easySolved: number;
    easyTotal: number;
    mediumSolved: number;
    mediumTotal: number;
    hardSolved: number;
    hardTotal: number;
    percentage: number;
  };
  activeSheet: 'all' | 'a2z' | 'sde-75' | 'top-150' | 'faang' | 'patterns-40';
  setActiveSheet: (sheet: 'all' | 'a2z' | 'sde-75' | 'top-150' | 'faang' | 'patterns-40') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filterDifficulty: 'all' | 'Easy' | 'Medium' | 'Hard';
  setFilterDifficulty: (diff: 'all' | 'Easy' | 'Medium' | 'Hard') => void;
  filterStatus: 'all' | ProblemStatus;
  setFilterStatus: (status: 'all' | ProblemStatus) => void;
  filterCompany: string;
  setFilterCompany: (company: string) => void;
  selectedProblem: Problem | null;
  setSelectedProblem: (problem: Problem | null) => void;
  resetProgress: () => void;
}

const STORAGE_KEY = 'algox_user_progress_v1';

const RoadmapContext = createContext<RoadmapContextType | undefined>(undefined);

export const RoadmapProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [problemStates, setProblemStates] = useState<Record<string, UserProblemState>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load user progress', e);
    }
    // Default initial mock progress for a friendly first load
    return {
      'p-two-sum': { status: 'solved', isBookmarked: true, notes: 'Classic two pointers after sorting, or O(N) hashmap.' },
      'p-kadanes-algorithm': { status: 'in_progress', isBookmarked: false, notes: 'Keep track of currMax and globalMax.' }
    };
  });

  const [activeSheet, setActiveSheet] = useState<'all' | 'a2z' | 'sde-75' | 'top-150' | 'faang' | 'patterns-40'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState<'all' | 'Easy' | 'Medium' | 'Hard'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | ProblemStatus>('all');
  const [filterCompany, setFilterCompany] = useState('');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(problemStates));
    } catch (e) {
      console.error('Failed to save user progress', e);
    }
  }, [problemStates]);

  const setProblemStatus = (problemId: string, status: ProblemStatus) => {
    setProblemStates(prev => {
      const current = prev[problemId] || { status: 'unsolved', isBookmarked: false, notes: '' };
      return {
        ...prev,
        [problemId]: {
          ...current,
          status,
          lastAttemptedAt: new Date().toISOString()
        }
      };
    });
  };

  const toggleBookmark = (problemId: string) => {
    setProblemStates(prev => {
      const current = prev[problemId] || { status: 'unsolved', isBookmarked: false, notes: '' };
      return {
        ...prev,
        [problemId]: {
          ...current,
          isBookmarked: !current.isBookmarked
        }
      };
    });
  };

  const saveProblemNote = (problemId: string, notes: string) => {
    setProblemStates(prev => {
      const current = prev[problemId] || { status: 'unsolved', isBookmarked: false, notes: '' };
      return {
        ...prev,
        [problemId]: {
          ...current,
          notes
        }
      };
    });
  };

  const saveUserCode = (problemId: string, language: string, code: string) => {
    setProblemStates(prev => {
      const current = prev[problemId] || { status: 'unsolved', isBookmarked: false, notes: '' };
      return {
        ...prev,
        [problemId]: {
          ...current,
          userCode: {
            ...(current.userCode || {}),
            [language]: code
          }
        }
      };
    });
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all your problem solving progress?')) {
      setProblemStates({});
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  // Compute live statistics
  const total = ALL_PROBLEMS.length;
  let solved = 0;
  let inProgress = 0;
  let easySolved = 0;
  let easyTotal = 0;
  let mediumSolved = 0;
  let mediumTotal = 0;
  let hardSolved = 0;
  let hardTotal = 0;

  ALL_PROBLEMS.forEach(p => {
    if (p.difficulty === 'Easy') easyTotal++;
    if (p.difficulty === 'Medium') mediumTotal++;
    if (p.difficulty === 'Hard') hardTotal++;

    const st = problemStates[p.id]?.status;
    if (st === 'solved') {
      solved++;
      if (p.difficulty === 'Easy') easySolved++;
      if (p.difficulty === 'Medium') mediumSolved++;
      if (p.difficulty === 'Hard') hardSolved++;
    } else if (st === 'in_progress') {
      inProgress++;
    }
  });

  const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;

  return (
    <RoadmapContext.Provider
      value={{
        problemStates,
        setProblemStatus,
        toggleBookmark,
        saveProblemNote,
        saveUserCode,
        stats: {
          total,
          solved,
          inProgress,
          easySolved,
          easyTotal,
          mediumSolved,
          mediumTotal,
          hardSolved,
          hardTotal,
          percentage
        },
        activeSheet,
        setActiveSheet,
        searchQuery,
        setSearchQuery,
        filterDifficulty,
        setFilterDifficulty,
        filterStatus,
        setFilterStatus,
        filterCompany,
        setFilterCompany,
        selectedProblem,
        setSelectedProblem,
        resetProgress
      }}
    >
      {children}
    </RoadmapContext.Provider>
  );
};

export const useRoadmap = () => {
  const context = useContext(RoadmapContext);
  if (!context) {
    throw new Error('useRoadmap must be used within a RoadmapProvider');
  }
  return context;
};
