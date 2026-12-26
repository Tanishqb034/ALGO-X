import React from 'react';

interface CompanyLogoProps {
  type: 'amazon' | 'flipkart' | 'uber' | 'paypal' | 'infosys' | 'tcs' | 'cognizant' | 'accenture';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CompanyLogo: React.FC<CompanyLogoProps> = ({ 
  type, 
  className = '', 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  };

  switch (type) {
    case 'amazon':
      return (
        <div className={`rounded-xl bg-[#232f3e] border border-amber-500/30 flex items-center justify-center p-2 text-white shrink-0 shadow-xs ${sizeClasses[size]} ${className}`}>
          {/* Amazon Orange Smile Arrow Logo */}
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M7 19C11.5 22.5 19.5 22.5 24.5 17.5" stroke="#ff9900" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M22 17L25 17.5L24 20.5" stroke="#ff9900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 9C12 9 10 11 10 13C10 14.5 11 15 12 15C13.5 15 14.5 13.5 14.5 13.5V9H12ZM16.5 9V14.5C16.5 14.5 15.2 16.5 12.5 16.5C10 16.5 8 14.8 8 12.5C8 10 10.2 7.5 13.5 7.5C15 7.5 16.5 8 16.5 9Z" fill="white" />
          </svg>
        </div>
      );

    case 'flipkart':
      return (
        <div className={`rounded-xl bg-[#2874f0] border border-blue-400/30 flex items-center justify-center p-2 shrink-0 shadow-xs ${sizeClasses[size]} ${className}`}>
          {/* Flipkart Yellow Shopping Bag with Blue 'f' */}
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <rect x="6" y="8" width="20" height="20" rx="3" fill="#ffe500" />
            <path d="M11 8V6C11 4.5 12.5 3 14 3H18C19.5 3 21 4.5 21 6V8" stroke="#ffe500" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M14 13H19M14 13V24M14 18H18" stroke="#2874f0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );

    case 'uber':
      return (
        <div className={`rounded-xl bg-black border border-white/20 flex items-center justify-center p-1.5 shrink-0 shadow-xs ${sizeClasses[size]} ${className}`}>
          {/* Uber Bold Modern Typography */}
          <span className="font-extrabold tracking-tight text-white font-sans text-[11px] sm:text-xs">
            Uber
          </span>
        </div>
      );

    case 'paypal':
      return (
        <div className={`rounded-xl bg-[#003087] border border-blue-400/30 flex items-center justify-center p-2 shrink-0 shadow-xs ${sizeClasses[size]} ${className}`}>
          {/* PayPal Dual Overlapping 'P' Logo */}
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <path d="M9 7H17C19.5 7 21.5 8.5 21.5 11C21.5 13.5 19.5 15 17 15H12L10 25H7L9 7Z" fill="#0079C1" />
            <path d="M12 11H20C22.5 11 24.5 12.5 24.5 15C24.5 17.5 22.5 19 20 19H15L13.5 27H10.5L12 11Z" fill="#00457C" opacity="0.85" />
          </svg>
        </div>
      );

    case 'infosys':
      return (
        <div className={`rounded-xl bg-[#007cc3] border border-sky-400/30 flex items-center justify-center p-1.5 shrink-0 shadow-xs ${sizeClasses[size]} ${className}`}>
          {/* Infosys Clean Wordmark Logo */}
          <span className="font-black tracking-tight text-white font-sans text-[10px] sm:text-[11px] lowercase italic">
            infosys
          </span>
        </div>
      );

    case 'tcs':
      return (
        <div className={`rounded-xl bg-gradient-to-br from-[#1f3c88] to-[#070d59] border border-blue-400/30 flex items-center justify-center p-1.5 shrink-0 shadow-xs ${sizeClasses[size]} ${className}`}>
          {/* TCS Tata Logo */}
          <div className="flex flex-col items-center justify-center leading-none">
            <span className="text-[7px] tracking-widest uppercase font-bold text-sky-300">TATA</span>
            <span className="font-black text-[12px] text-white tracking-wider">TCS</span>
          </div>
        </div>
      );

    case 'cognizant':
      return (
        <div className={`rounded-xl bg-[#0033a0] border border-blue-400/30 flex items-center justify-center p-2 shrink-0 shadow-xs ${sizeClasses[size]} ${className}`}>
          {/* Cognizant Stylized 'C' Emblem */}
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <circle cx="16" cy="16" r="10" stroke="white" strokeWidth="2.5" strokeDasharray="50 15" strokeLinecap="round" />
            <circle cx="16" cy="16" r="4.5" fill="#00B2E2" />
          </svg>
        </div>
      );

    case 'accenture':
      return (
        <div className={`rounded-xl bg-[#111111] border border-purple-500/30 flex items-center justify-center p-1.5 shrink-0 shadow-xs ${sizeClasses[size]} ${className}`}>
          {/* Accenture Greater-Than Arrow Above Logo */}
          <div className="flex items-center gap-0.5">
            <span className="font-black text-purple-500 text-sm leading-none">&gt;</span>
            <span className="font-bold text-white text-[10px] sm:text-[11px] tracking-tight">accenture</span>
          </div>
        </div>
      );

    default:
      return (
        <div className={`rounded-xl bg-surface border border-border flex items-center justify-center ${sizeClasses[size]} ${className}`}>
          <span className="font-bold text-foreground">Co</span>
        </div>
      );
  }
};
