import React, { useState, useEffect } from 'react';
import { HyntsLogo } from './HyntsLogo';

interface PreloaderProps {
  onComplete?: () => void;
  minDuration?: number;
}

export const Preloader: React.FC<PreloaderProps> = ({ 
  onComplete,
  minDuration = 1200 
}) => {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        setIsFinished(true);
        onComplete?.();
      }, 400);
    }, minDuration);

    return () => clearTimeout(timer);
  }, [minDuration, onComplete]);

  if (isFinished) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black select-none transition-all duration-400 ease-out ${
        isFadingOut ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      aria-label="Loading algox"
    >
      {/* Ambient background glow */}
      <div className="absolute w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-orange-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none" />

      {/* Modern Center Piece */}
      <div className="relative z-10 flex flex-col items-center">
        {/* algox Wordmark */}
        <div className="scale-125 sm:scale-150 py-2 text-white">
          <HyntsLogo size="lg" showText={true} />
        </div>

        {/* Minimalist hairline accent line that expands smoothly */}
        <div className="mt-6 w-36 sm:w-44 h-[2px] bg-neutral-900 rounded-full overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500 to-transparent animate-shimmerLine" />
        </div>
      </div>

      <style>{`
        @keyframes shimmerLine {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmerLine {
          animation: shimmerLine 1.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
