import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    id: '1',
    category: 'Getting started',
    question: 'What is algox?',
    answer: 'algox is an AI-powered platform for technical interview and placement preparation, inspired by top platforms like takeuforward. It brings together structured DSA learning, code practice, algorithmic patterns, real-time AI whiteboard solving, and revision tools so you can build your fundamentals and prepare for interviews in one place.'
  },
  {
    id: '2',
    category: 'Getting started',
    question: 'Can I use algox if I am a complete beginner?',
    answer: 'Yes, absolutely. The curriculum begins at Step 1: Learn the Basics (Time & Space Complexity, basic math, bit manipulation, and foundational array operations). Each problem includes naive brute-force intuitions before progressing to optimal solutions.'
  },
  {
    id: '3',
    category: 'Getting started',
    question: 'How is algox different from other coding platforms?',
    answer: 'algox combines the comprehensive takeuforward-style roadmap with an intelligent AI Problem Solver that does not just give code—it provides Socratic hints, whiteboard-ready algorithmic derivations, visual dry runs, counterexample generation, and simulated mock interviews.'
  },
  {
    id: '4',
    category: 'Learning and curriculum',
    question: 'Which programming languages are supported?',
    answer: 'All roadmap problems and AI solutions provide idiomatic code in C++, Java, Python 3, and JavaScript/TypeScript with detailed inline comments.'
  },
  {
    id: '5',
    category: 'Learning and curriculum',
    question: 'What sheets are included in the curriculum?',
    answer: 'algox features the complete A2Z DSA Roadmap, the Striver SDE 75 sheet, the Top 150 Core sheet, the FAANG High Frequency sheet, and the algox Sheet covering 40 core patterns and 450+ problems.'
  },
  {
    id: '6',
    category: 'Planning and progress',
    question: 'How does Planly work in algox?',
    answer: 'Planly acts as your personal study planner. It tracks your daily tasks, sets revision targets (e.g. Solve 3 DSA problems, Revise Monotonic Stack, Practice OOPS), and dynamically updates your streak and solved velocity.'
  },
  {
    id: '7',
    category: 'Practice and learning support',
    question: 'How does the AI Problem Solver help without spoiling answers?',
    answer: 'Through Socratic Hint Mode. The AI provides Level 1 (Intuitive Observation), Level 2 (Data Structure Guidance), and Level 3 (Algorithmic Blueprint) hints so you can solve the problem with hints before viewing the complete code.'
  },
  {
    id: '8',
    category: 'Revision, interviews, and help',
    question: 'Can I do mock interviews on algox?',
    answer: 'Yes. The Mock Interview Coach simulates a realistic 1-on-1 interview round with a Tier-1 tech company interviewer. The AI probes your problem constraints, asks for time/space complexity, and tests tricky counterexample edge cases.'
  }
];

const CATEGORIES = [
  'Getting started',
  'Learning and curriculum',
  'Planning and progress',
  'Practice and learning support',
  'Revision, interviews, and help'
];

export const FaqView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Getting started');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ '1': true, '2': false });

  const toggleOpen = (id: string) => {
    setOpenIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaqs = FAQ_DATA.filter(f => f.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 text-slate-900">
      
      {/* Header section */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
          Frequently asked questions
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
          Find your starting point and learn how to make the most of algox.
        </p>
      </div>

      {/* Grid: Left Category Pills + Right Accordions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Category Pills on Left */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`w-full px-4 py-3 rounded-xl text-left text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions on Right */}
        <div className="lg:col-span-8 space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openIds[faq.id] ?? false;

            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs transition-colors"
              >
                <button
                  onClick={() => toggleOpen(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-900">
                    {faq.question}
                  </span>
                  <div className="p-1 rounded text-slate-400">
                    {isOpen ? <ChevronUp className="w-5 h-5 text-slate-600" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 font-sans">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
