import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ChevronDown, 
  ExternalLink, 
  PlayCircle, 
  Youtube, 
  Clock, 
  Search,
  BookOpen,
  Sparkles,
  ArrowRight,
  Code2,
  Database,
  Cpu,
  Layers,
  GraduationCap
} from 'lucide-react';
import { 
  ALL_CORE_COURSES, 
  CoreCourseData, 
  CourseModule, 
  LectureItem 
} from '../data/coreSubjectsData';

interface CoreSubjectsViewProps {
  initialCourseId?: string;
  onSelectCourse?: (courseId: string) => void;
}

export const CoreSubjectsView: React.FC<CoreSubjectsViewProps> = ({
  initialCourseId,
  onSelectCourse
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initialCourseId || ALL_CORE_COURSES[0].id
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showFullDesc, setShowFullDesc] = useState<boolean>(false);

  // Sync if prop changes
  useEffect(() => {
    if (initialCourseId) {
      setSelectedCourseId(initialCourseId);
    }
  }, [initialCourseId]);

  const activeCourse = ALL_CORE_COURSES.find((c) => c.id === selectedCourseId) || ALL_CORE_COURSES[0];

  // Expanded modules state
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    () => new Set(activeCourse.modules.length > 0 ? [activeCourse.modules[0].id] : [])
  );

  // Completed lecture IDs per course in localStorage
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(activeCourse.storageKey);
      if (stored) return new Set(JSON.parse(stored));
    } catch {
      // ignore
    }
    return new Set<string>();
  });

  // Reload when course changes
  useEffect(() => {
    try {
      const stored = localStorage.getItem(activeCourse.storageKey);
      setCompletedIds(stored ? new Set(JSON.parse(stored)) : new Set<string>());
    } catch {
      setCompletedIds(new Set<string>());
    }
    setExpandedModules(new Set(activeCourse.modules.length > 0 ? [activeCourse.modules[0].id] : []));
    setShowFullDesc(false);
    setSearchQuery('');
  }, [activeCourse.id, activeCourse.storageKey]);

  const toggleLectureComplete = (lectureId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(lectureId)) next.delete(lectureId);
      else next.add(lectureId);
      try {
        localStorage.setItem(activeCourse.storageKey, JSON.stringify(Array.from(next)));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleModuleExpand = (moduleId: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) next.delete(moduleId);
      else next.add(moduleId);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedModules(new Set(activeCourse.modules.map((m) => m.id)));
  };

  const collapseAll = () => {
    setExpandedModules(new Set());
  };

  const totalVideos = activeCourse.totalVideos;
  const completedCount = completedIds.size;
  const progressPercent = totalVideos > 0 ? Math.round((completedCount / totalVideos) * 100) : 0;

  // SVG Circular progress
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  // Filter modules/lectures based on search query
  const queryLower = searchQuery.trim().toLowerCase();
  const filteredModules = activeCourse.modules.map((mod) => {
    if (!queryLower) return mod;
    const matchingLectures = mod.lectures.filter(
      (lec) =>
        lec.title.toLowerCase().includes(queryLower) ||
        `day ${lec.number}`.includes(queryLower) ||
        `lecture ${lec.number}`.includes(queryLower)
    );
    return {
      ...mod,
      lectures: matchingLectures,
    };
  }).filter((mod) => !queryLower || mod.lectures.length > 0);

  // Icon mapping helper for cards
  const getCourseIcon = (courseId: string) => {
    switch (courseId) {
      case 'python-cwh':
        return <Code2 className="w-5 h-5 text-amber-400" />;
      case 'sql-baraa':
        return <Database className="w-5 h-5 text-sky-400" />;
      case 'datascience-campusx':
        return <Sparkles className="w-5 h-5 text-emerald-400" />;
      case 'java-telusko':
        return <Cpu className="w-5 h-5 text-orange-400" />;
      case 'springboot-coderarmy':
        return <Layers className="w-5 h-5 text-lime-400" />;
      case 'dataeng-ansh-lamba':
        return <GraduationCap className="w-5 h-5 text-purple-400" />;
      default:
        return <BookOpen className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-16 max-w-5xl mx-auto">
      
      {/* Top Banner / Course Switcher Tabs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
              Core Engineering Courses
            </h1>
            <p className="text-sm text-muted mt-1">
              Curated masterclasses with YouTube video links for every lecture, categorized from fundamentals to interview readiness.
            </p>
          </div>
        </div>

        {/* Course Selection Horizontal Pill Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin pt-2">
          {ALL_CORE_COURSES.map((course) => {
            const isSelected = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                onClick={() => {
                  setSelectedCourseId(course.id);
                  if (onSelectCourse) onSelectCourse(course.id);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-foreground text-background border-foreground shadow-sm'
                    : 'bg-surface text-muted border-border hover:text-foreground hover:bg-surface-hover'
                }`}
              >
                {getCourseIcon(course.id)}
                <span>{course.subject}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  isSelected ? 'bg-background/20 text-background' : 'bg-background text-muted'
                }`}>
                  {course.totalVideos}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Course Card Header */}
      <div className="rounded-2xl bg-surface border border-border p-6 sm:p-7 space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-surface-hover text-foreground border border-border">
              {activeCourse.subject}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md text-muted border border-border/60">
              Instructor: {activeCourse.creator}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            {activeCourse.title}
          </h2>

          {showFullDesc ? (
            <p className="text-sm text-muted leading-relaxed">
              {activeCourse.description}
            </p>
          ) : (
            <p className="text-sm text-muted line-clamp-2">
              {activeCourse.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => setShowFullDesc(!showFullDesc)}
              className="text-xs font-bold text-foreground hover:underline cursor-pointer"
            >
              {showFullDesc ? 'Read Less' : 'Read More'}
            </button>

            <span className="text-muted/40">•</span>

            <a
              href={activeCourse.playlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-red-500 hover:text-red-400 transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
              <span>Full YouTube Playlist</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <span className="text-muted/40">•</span>

            <span className="text-xs font-medium text-muted">
              {activeCourse.totalVideos} Lectures Total
            </span>
          </div>
        </div>

        {/* Progress Box & Search Bar Row */}
        <div className="pt-3 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Circular progress meter */}
          <div className="flex items-center gap-4 bg-background/80 px-4 py-3 rounded-xl border border-border">
            <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  className="text-border/80"
                />
                <circle
                  cx="24"
                  cy="24"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="text-foreground transition-all duration-500 ease-out"
                />
              </svg>
              <span className="absolute text-[11px] font-bold text-foreground">
                {progressPercent}%
              </span>
            </div>

            <div>
              <div className="text-xs font-bold text-foreground">Overall Progress</div>
              <div className="text-xs text-muted font-mono mt-0.5">
                {completedCount} / {totalVideos} Lectures Completed
              </div>
            </div>
          </div>

          {/* Lecture Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lecture titles or day numbers..."
              className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-foreground placeholder:text-muted focus:outline-none focus:border-foreground transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>

          {/* Expand/Collapse All */}
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={expandAll}
              className="text-xs text-muted hover:text-foreground font-medium px-2 py-1 rounded hover:bg-surface-hover"
            >
              Expand All
            </button>
            <span className="text-muted/30">|</span>
            <button
              onClick={collapseAll}
              className="text-xs text-muted hover:text-foreground font-medium px-2 py-1 rounded hover:bg-surface-hover"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {/* Modules & Lectures List */}
      <div className="space-y-3">
        {filteredModules.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-surface border border-border">
            <p className="text-sm font-semibold text-foreground">No lectures matched "{searchQuery}"</p>
            <p className="text-xs text-muted mt-1">Try searching for keywords like "loops", "joins", or "spark".</p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-foreground text-background hover:opacity-90"
            >
              Reset Search
            </button>
          </div>
        ) : (
          filteredModules.map((moduleItem) => {
            const isExpanded = expandedModules.has(moduleItem.id);
            const moduleCompletedCount = moduleItem.lectures.filter((lec) =>
              completedIds.has(lec.id)
            ).length;
            const moduleTotal = moduleItem.lectures.length;
            const isAllCompleted = moduleTotal > 0 && moduleCompletedCount === moduleTotal;

            return (
              <div 
                key={moduleItem.id}
                className="rounded-xl border border-border bg-surface overflow-hidden transition-colors"
              >
                {/* Module Accordion Header */}
                <button
                  onClick={() => toggleModuleExpand(moduleItem.id)}
                  className="w-full flex items-center justify-between p-4 sm:px-5 hover:bg-surface-hover/70 transition-colors text-left"
                >
                  <div className="flex items-center gap-3 pr-2">
                    <span className="font-semibold text-xs sm:text-sm text-foreground">
                      {moduleItem.title}
                    </span>
                    {isAllCompleted && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 shrink-0">
                        Completed
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-xs font-mono text-muted">
                      {moduleCompletedCount} / {moduleTotal}
                    </div>
                    <div className={`p-1 rounded-md text-muted transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-foreground' : ''
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                {/* Lectures List */}
                {isExpanded && (
                  <div className="border-t border-border/80 bg-background/50 divide-y divide-border/60">
                    {moduleItem.lectures.map((lecture) => {
                      const isComplete = completedIds.has(lecture.id);

                      return (
                        <div
                          key={lecture.id}
                          className={`flex items-center justify-between px-4 sm:px-5 py-3 hover:bg-surface-hover/50 transition-colors gap-3 ${
                            isComplete ? 'bg-surface/30' : ''
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            {/* Checkbox button */}
                            <button
                              onClick={() => toggleLectureComplete(lecture.id)}
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                isComplete
                                  ? 'bg-foreground border-foreground text-background'
                                  : 'border-border/80 hover:border-foreground/60 bg-surface'
                              }`}
                              title={isComplete ? 'Mark lecture as incomplete' : 'Mark lecture as complete'}
                            >
                              {isComplete && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </button>

                            {/* Lecture title */}
                            <div className="min-w-0">
                              <a
                                href={lecture.youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`text-xs sm:text-sm font-medium hover:underline block truncate ${
                                  isComplete
                                    ? 'text-muted line-through decoration-border'
                                    : 'text-foreground hover:text-red-400'
                                }`}
                              >
                                {lecture.title}
                              </a>
                            </div>
                          </div>

                          {/* Right: duration & youtube watch button */}
                          <div className="flex items-center gap-2.5 shrink-0">
                            {lecture.duration && (
                              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-muted bg-surface px-2 py-0.5 rounded border border-border/60">
                                <Clock className="w-3 h-3 text-muted/70" />
                                {lecture.duration}
                              </span>
                            )}

                            <a
                              href={lecture.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-surface hover:bg-red-500/10 text-muted hover:text-red-400 border border-border transition-colors group"
                              title="Watch on YouTube"
                            >
                              <Youtube className="w-3.5 h-3.5 text-red-500 group-hover:scale-110 transition-transform" />
                              <span className="hidden md:inline">Watch</span>
                              <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Quick Course Cards Switcher */}
      <div className="space-y-4 pt-6 border-t border-border">
        <h3 className="text-sm font-bold text-foreground tracking-wide uppercase">
          All Core Engineering Courses
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_CORE_COURSES.map((course) => {
            const isCurrent = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                onClick={() => {
                  setSelectedCourseId(course.id);
                  if (onSelectCourse) onSelectCourse(course.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-4 rounded-xl border text-left transition-all relative flex flex-col justify-between ${
                  isCurrent 
                    ? 'bg-surface border-foreground shadow-xs' 
                    : 'bg-surface border-border hover:border-foreground/40 hover:bg-surface-hover'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-surface-hover text-muted border border-border">
                      {course.creator}
                    </span>
                    <span className="text-xs font-mono text-muted">
                      {course.totalVideos} Videos
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground">
                    {course.subject}
                  </h4>
                  <p className="text-xs text-muted line-clamp-2 mt-1">
                    {course.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-muted">
                  <span>{course.modules.length} Modules</span>
                  <span className="flex items-center gap-1 text-foreground group-hover:underline">
                    View Course <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
