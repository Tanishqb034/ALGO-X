import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ChevronDown, 
  ExternalLink, 
  PlayCircle, 
  Youtube, 
  Clock 
} from 'lucide-react';
import { LOVE_BABBAR_PLAYLIST, DsaPlaylistData } from '../data/loveBabbarPlaylistData';

interface LoveBabbarPlaylistViewProps {
  playlist?: DsaPlaylistData;
}

export const LoveBabbarPlaylistView: React.FC<LoveBabbarPlaylistViewProps> = ({ 
  playlist = LOVE_BABBAR_PLAYLIST 
}) => {
  const [showFullDesc, setShowFullDesc] = useState<boolean>(false);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(
    () => new Set(playlist.modules.length > 0 ? [playlist.modules[0].id] : [])
  );

  // Scoped completed video indices in localStorage based on current playlist
  const [completedIndices, setCompletedIndices] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(playlist.storageKey);
      if (stored) return new Set(JSON.parse(stored));
    } catch {
      // ignore
    }
    return new Set<number>();
  });

  // Keep state in sync if playlist changes
  useEffect(() => {
    try {
      const stored = localStorage.getItem(playlist.storageKey);
      setCompletedIndices(stored ? new Set(JSON.parse(stored)) : new Set<number>());
    } catch {
      setCompletedIndices(new Set<number>());
    }
    setExpandedModules(new Set(playlist.modules.length > 0 ? [playlist.modules[0].id] : []));
    setShowFullDesc(false);
  }, [playlist.id, playlist.storageKey, playlist.modules]);

  const toggleVideoComplete = (index: number) => {
    setCompletedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      try {
        localStorage.setItem(playlist.storageKey, JSON.stringify(Array.from(next)));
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

  const totalVideos = playlist.modules.reduce((sum, m) => sum + m.videoCount, 0);
  const completedCount = completedIndices.size;
  const progressPercent = totalVideos > 0 ? Math.round((completedCount / totalVideos) * 100) : 0;

  // SVG Circular progress
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="space-y-6 animate-fadeIn pb-16 max-w-5xl mx-auto">
      
      {/* Title & Description matching screenshot */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
          {playlist.title}
        </h1>

        {showFullDesc ? (
          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-4xl">
            {playlist.description}
          </p>
        ) : (
          <p className="text-sm text-muted line-clamp-2 max-w-4xl">
            {playlist.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            onClick={() => setShowFullDesc(!showFullDesc)}
            className="text-xs sm:text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors cursor-pointer"
          >
            {showFullDesc ? 'Read Less' : 'Read More'}
          </button>

          <a
            href={playlist.playlistUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-red-600/10 text-red-500 hover:bg-red-600/20 border border-red-500/30 transition-colors cursor-pointer"
          >
            <Youtube className="w-3.5 h-3.5 fill-red-500" />
            <span>Open YouTube Playlist</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Creator & Total Videos info matching screenshot */}
        <div className="text-xs font-semibold text-muted pt-2 flex items-center gap-2">
          <span>Creator: <strong className="text-foreground">{playlist.creator}</strong></span>
          <span>•</span>
          <span>Total Videos: <strong className="text-foreground">{totalVideos}</strong></span>
        </div>
      </div>

      {/* Overall Progress Box matching Screenshot */}
      <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border inline-flex items-center gap-4 shadow-sm min-w-[260px]">
        <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
          <svg className="w-14 h-14 transform -rotate-90" viewBox="0 0 54 54">
            <circle
              cx="27"
              cy="27"
              r={radius}
              className="stroke-border"
              strokeWidth="4"
              fill="transparent"
            />
            <circle
              cx="27"
              cy="27"
              r={radius}
              className="stroke-blue-500 transition-all duration-500 ease-out"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute text-xs font-bold text-foreground">
            {progressPercent}%
          </span>
        </div>

        <div>
          <div className="text-sm font-bold text-foreground">Overall Progress</div>
          <div className="text-xs text-muted font-medium mt-0.5">
            {completedCount}/{totalVideos}
          </div>
        </div>
      </div>

      {/* Modules List matching Screenshot */}
      <div className="space-y-3 pt-2">
        {playlist.modules.map((module) => {
          const isExpanded = expandedModules.has(module.id);
          const completedInModule = module.videos.filter((v) => completedIndices.has(v.index)).length;
          const moduleProgressPercent = Math.round((completedInModule / module.videoCount) * 100);

          return (
            <div 
              key={module.id}
              className="rounded-2xl border border-border bg-surface/60 overflow-hidden shadow-xs transition-all"
            >
              {/* Module Header matching Screenshot */}
              <button
                type="button"
                onClick={() => toggleModuleExpand(module.id)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-surface-hover/60 transition-colors cursor-pointer select-none"
              >
                <div className="pr-4">
                  <h3 className="text-sm sm:text-base font-bold text-foreground">
                    {module.title}
                  </h3>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  {/* Subtle Progress Bar matching Screenshot */}
                  <div className="w-24 sm:w-32 h-2 rounded-full bg-border/80 overflow-hidden hidden xs:block">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-300"
                      style={{ width: `${moduleProgressPercent}%` }}
                    />
                  </div>

                  {/* Count: e.g. 0 / 10 */}
                  <span className="text-xs sm:text-sm font-semibold text-muted min-w-[45px] text-right">
                    {completedInModule} / {module.videoCount}
                  </span>

                  {/* Down Chevron */}
                  <ChevronDown 
                    className={`w-4 h-4 text-muted transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`} 
                  />
                </div>
              </button>

              {/* Expanded Videos List */}
              {isExpanded && (
                <div className="border-t border-border/80 divide-y divide-border/50 bg-background/50">
                  {module.videos.map((video) => {
                    const isCompleted = completedIndices.has(video.index);

                    return (
                      <div
                        key={video.index}
                        className="flex items-center justify-between px-4 sm:px-6 py-3.5 hover:bg-surface/80 transition-colors"
                      >
                        <div className="flex items-center gap-3 pr-3 min-w-0">
                          {/* Checkbox */}
                          <button
                            type="button"
                            onClick={() => toggleVideoComplete(video.index)}
                            aria-label={`Mark video ${video.index} watched`}
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                              isCompleted
                                ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                                : 'border-muted/50 hover:border-muted bg-background/50'
                            }`}
                          >
                            {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </button>

                          {/* Video Title */}
                          <a
                            href={video.youtubeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={`text-xs sm:text-sm font-medium transition-colors hover:text-blue-400 truncate ${
                              isCompleted ? 'text-muted line-through opacity-80' : 'text-foreground'
                            }`}
                          >
                            {video.title}
                          </a>
                        </div>

                        {/* Right: Duration + YouTube Play Link */}
                        <div className="flex items-center gap-3 shrink-0">
                          {video.duration && (
                            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-muted font-mono">
                              <Clock className="w-3 h-3 text-muted" />
                              {video.duration}
                            </span>
                          )}

                          <a
                            href={video.youtubeUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Watch Lecture on YouTube"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-600/10 text-red-500 hover:bg-red-600/20 border border-red-500/20 transition-all cursor-pointer"
                          >
                            <PlayCircle className="w-3.5 h-3.5" />
                            <span className="hidden md:inline">Watch</span>
                          </a>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
