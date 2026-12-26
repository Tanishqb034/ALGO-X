import React from 'react';

interface HyntsLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const HyntsLogo: React.FC<HyntsLogoProps> = ({ 
  className = '', 
  size = 'md',
  showText = true 
}) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl sm:text-5xl',
  };

  const compactSizeClasses = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  if (!showText) {
    return (
      <div className={`select-none flex items-center justify-center ${className}`}>
        <span className={`font-black tracking-tighter font-sans text-foreground ${compactSizeClasses[size]}`}>
          a<span className="text-orange-500">x</span>
        </span>
      </div>
    );
  }

  return (
    <div className={`select-none inline-flex items-center transition-opacity hover:opacity-95 ${className}`}>
      <span className={`font-black tracking-tight font-sans text-foreground ${sizeClasses[size]}`}>
        algo<span className="text-orange-500">x</span>
      </span>
    </div>
  );
};
