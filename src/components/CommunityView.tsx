import React, { useState } from 'react';
import { Briefcase, MessageSquare, ExternalLink, Calendar, MapPin, DollarSign, Award, ChevronRight } from 'lucide-react';
import { INTERVIEW_EXPERIENCES, JOB_OPENINGS } from '../data/hyntsData';

export const CommunityView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'experiences' | 'jobs'>('experiences');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Top Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-foreground">
            Algox Community
          </h1>
          <p className="mt-1 text-sm text-muted">
            Real interview experiences and active tech job openings directly from fellow engineers.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex p-1 rounded-xl bg-surface border border-border">
          <button
            onClick={() => setActiveTab('experiences')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'experiences'
                ? 'bg-foreground text-background shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Interview Experiences</span>
          </button>
          <button
            onClick={() => setActiveTab('jobs')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'jobs'
                ? 'bg-foreground text-background shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Active Job Openings</span>
          </button>
        </div>
      </div>

      {/* EXPERIENCES TAB */}
      {activeTab === 'experiences' && (
        <div className="space-y-6">
          {INTERVIEW_EXPERIENCES.map((exp) => (
            <div key={exp.id} className="p-6 sm:p-7 rounded-2xl bg-surface border border-border space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/80">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-foreground">{exp.company}</h2>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      {exp.status}
                    </span>
                    <span className="text-xs font-bold text-orange-500">
                      {exp.packageText}
                    </span>
                  </div>
                  <div className="text-xs text-muted mt-1">
                    {exp.role} • Shared by {exp.author} • {exp.date}
                  </div>
                </div>
              </div>

              {/* Rounds Breakdown */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                  Interview Rounds & Questions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exp.rounds.map((round, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-background border border-border/80 space-y-2">
                      <h4 className="font-bold text-xs text-foreground">{round.name}</h4>
                      <p className="text-xs text-muted leading-relaxed">{round.description}</p>
                      <div className="pt-1 flex flex-wrap gap-1">
                        {round.questionsAsked.map((q, i) => (
                          <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-surface border border-border/60 text-muted">
                            {q}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Candidate Advice */}
              <div className="p-4 rounded-xl bg-background border border-border/60 text-xs text-muted">
                <strong className="text-foreground font-semibold">Key Takeaway & Advice: </strong>
                {exp.advice}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* JOBS TAB */}
      {activeTab === 'jobs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {JOB_OPENINGS.map((job) => (
            <div key={job.id} className="p-6 rounded-2xl bg-surface border border-border flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                    {job.company}
                  </span>
                  <span className="text-[11px] text-muted">{job.postedDate}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground">{job.role}</h3>

                <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-muted" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-foreground">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                    {job.ctc}
                  </span>
                  <span>•</span>
                  <span>{job.experienceLevel}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {job.tags.map((tag) => (
                    <span key={tag} className="text-[11px] px-2.5 py-0.5 rounded-md bg-background border border-border text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                <span className="text-xs text-muted">{job.type}</span>
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-foreground text-background hover:opacity-90 transition-all cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
