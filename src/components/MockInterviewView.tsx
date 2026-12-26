import React, { useState, useRef, useEffect } from 'react';
import { ALL_PROBLEMS } from '../data/roadmapData';
import { Problem } from '../types/dsa';
import { apiFetch, parseApiResponse } from '../utils/api';
import { 
  Bot, 
  Send, 
  RotateCcw, 
  Sparkles, 
  Award, 
  ChevronDown, 
  CheckCircle2, 
  Clock, 
  MessageSquare,
  User,
  HelpCircle
} from 'lucide-react';

export const MockInterviewView: React.FC = () => {
  const [selectedProblem, setSelectedProblem] = useState<Problem>(ALL_PROBLEMS[2]); // Default: Two Sum
  const [messages, setMessages] = useState<Array<{ role: 'interviewer' | 'user'; text: string; stage?: string; impression?: string; followUp?: string }>>([
    {
      role: 'interviewer',
      text: `Hello! I am your Senior Staff Interviewer today. We will be working on "${ALL_PROBLEMS[2].title}".\n\nProblem summary: ${ALL_PROBLEMS[2].summary}\n\nBefore writing any code, walk me through how you'd clarify the problem, any edge cases you're considering, and what your initial intuition is. Take your time!`,
      stage: 'clarification'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleStartInterviewForProblem = (problem: Problem) => {
    setSelectedProblem(problem);
    setMessages([
      {
        role: 'interviewer',
        text: `Welcome! Let's solve "${problem.title}".\n\nProblem Statement:\n${problem.description}\n\nBefore we jump to the code editor, tell me: what are the key constraints you notice, and how would you explain your naive vs optimal approach?`,
        stage: 'clarification'
      }
    ]);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isTyping) return;

    const userText = inputMessage.trim();
    setInputMessage('');
    const newHistory = [...messages, { role: 'user' as const, text: userText }];
    setMessages(newHistory);
    setIsTyping(true);

    try {
      const res = await apiFetch('/api/ai/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemTitle: selectedProblem.title,
          problemDescription: `${selectedProblem.description}\nConstraints: ${selectedProblem.constraints.join(', ')}`,
          history: newHistory,
          userMessage: userText
        })
      });

      const data = await parseApiResponse(res);
      if (res.ok) {
        setMessages(prev => [
          ...prev,
          {
            role: 'interviewer',
            text: data.reply,
            stage: data.stage,
            impression: data.candidateImpression,
            followUp: data.followUpQuestion
          }
        ]);
      } else {
        setMessages(prev => [
          ...prev,
          {
            role: 'interviewer',
            text: 'I appreciate your response. Could you elaborate on how your solution handles edge cases or extreme input bounds?'
          }
        ]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          role: 'interviewer',
          text: 'Good point. Let us continue: what is the Big-O time and space complexity of that approach?'
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const currentStage = messages[messages.length - 1]?.stage || 'clarification';
  const latestImpression = messages.filter(m => m.impression).pop()?.impression;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      
      {/* Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200 mb-2">
            <Bot className="w-3.5 h-3.5" />
            <span>Interactive Interview Simulation</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Mock Interview Coach
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Simulate a realistic Google/Meta interview round. Get probed on invariants, Big-O trade-offs, and communication clarity.
          </p>
        </div>

        {/* Problem selector */}
        <div className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <select
            value={selectedProblem.id}
            onChange={(e) => {
              const found = ALL_PROBLEMS.find(p => p.id === e.target.value);
              if (found) handleStartInterviewForProblem(found);
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-amber-500"
          >
            {ALL_PROBLEMS.map((prob) => (
              <option key={prob.id} value={prob.id}>
                {prob.difficulty}: {prob.title}
              </option>
            ))}
          </select>

          <button
            onClick={() => handleStartInterviewForProblem(selectedProblem)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Restart interview"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* Interviewer Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 rounded-xl px-5 py-3 border border-slate-200 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700">Interview Stage:</span>
          <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider bg-indigo-100 text-indigo-800 text-[10px]">
            {currentStage.replace('_', ' ')}
          </span>
        </div>

        {latestImpression && (
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700">Candidate Signal:</span>
            <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
              latestImpression === 'Strong'
                ? 'bg-emerald-100 text-emerald-800'
                : latestImpression === 'Good'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-amber-100 text-amber-800'
            }`}>
              {latestImpression}
            </span>
          </div>
        )}
      </div>

      {/* Chat Conversation Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[520px] overflow-hidden">
        
        {/* Messages list */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 ${
                msg.role === 'interviewer'
                  ? 'bg-gradient-to-tr from-indigo-600 to-indigo-500 shadow-xs'
                  : 'bg-slate-800'
              }`}>
                {msg.role === 'interviewer' ? (
                  <Bot className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'interviewer'
                    ? 'bg-slate-50 border border-slate-200 text-slate-900 rounded-tl-none'
                    : 'bg-indigo-600 text-white rounded-tr-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {msg.followUp && (
                  <div className="mt-2 pt-2 border-t border-slate-200/80 text-xs font-semibold text-indigo-900 bg-indigo-50/60 p-2 rounded-lg">
                    <strong>Next question:</strong> {msg.followUp}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 text-xs text-slate-500 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.4s]" />
                <span className="ml-1 font-medium">Interviewer is formulating feedback...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-3 bg-slate-50 border-t border-slate-200 flex items-center gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your response to the interviewer (e.g. 'I propose using two pointers from opposite ends...')..."
            className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 placeholder-slate-400"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim() || isTyping}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all disabled:opacity-50 flex items-center gap-1.5 shadow-xs"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
};
