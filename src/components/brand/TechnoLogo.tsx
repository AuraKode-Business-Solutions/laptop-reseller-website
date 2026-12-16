import React from 'react';

interface TechnoLogoProps {
  variant?: 'full' | 'mark' | 'compact';
  surface?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export function TechnoLogo({
  variant = 'full',
  surface = 'light',
  showTagline = false,
  className = '',
}: TechnoLogoProps) {
  const wordmarkColor = surface === 'dark' ? 'text-[#FFFFFF]' : 'text-[#1B2767]';
  const taglineColor = surface === 'dark' ? 'text-[#D1D5DB]' : 'text-[#4B5563]';

  return (
    <div className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {/* Authentic TC Leaf Green Interlocking Monogram */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={variant === 'compact' ? 'h-8 w-8 shrink-0' : 'h-9 w-9 shrink-0'}
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="42"
          height="42"
          rx="9"
          fill={surface === 'dark' ? '#131C4E' : '#ECFDF3'}
          stroke="#16803C"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path
          d="M8.5 14.2C14.8 11.4 23.8 10.6 31.8 11.5"
          stroke="#16803C"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M19.8 12.2V29.5"
          stroke="#16803C"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M34.2 19.6C31.9 17.5 28.8 16.8 25.8 17.4C21.1 18.3 18.2 22.8 19.4 27.6C20.5 32.1 25.1 34.8 29.8 33.7C32.2 33.1 34.1 31.8 35.4 30"
          stroke="#16803C"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {variant !== 'mark' && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-tight whitespace-nowrap ${
              variant === 'compact' ? 'text-[15px]' : 'text-[18px]'
            } ${wordmarkColor}`}
          >
            Techno Computech
          </span>
          {showTagline && (
            <span
              className={`mt-1 text-[11px] font-medium whitespace-nowrap ${taglineColor}`}
            >
              The Best Deal Point · Siliguri
            </span>
          )}
        </div>
      )}
    </div>
  );
}
