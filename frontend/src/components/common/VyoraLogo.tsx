import React from 'react';
import { cn } from '../../utils/validators';

interface VyoraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Faceted blue-to-violet V ribbon logo + "VYORA AI" wordmark matching the reference identity.
 */
export const VyoraLogo: React.FC<VyoraLogoProps> = ({ size = 'md', className }) => {
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8 sm:w-9 sm:h-9';
  const textSize =
    size === 'sm'
      ? 'text-base sm:text-lg'
      : size === 'lg'
        ? 'text-xl sm:text-2xl'
        : 'text-lg sm:text-xl';

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSize, 'shrink-0 drop-shadow-[0_4px_12px_rgba(37,99,235,0.28)]')}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vyora-left-wing" x1="6" y1="8" x2="26" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="vyora-right-wing" x1="42" y1="8" x2="20" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="vyora-fold" x1="18" y1="22" x2="32" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* Left faceted ribbon */}
        <path
          d="M5.5 10.5C4.8 9.2 5.7 7.5 7.2 7.5H15.2C16.1 7.5 16.9 8 17.3 8.8L25.5 25.5L21 38.5C20.5 39.8 18.8 39.9 18.1 38.7L5.5 10.5Z"
          fill="url(#vyora-left-wing)"
        />
        {/* Right faceted ribbon */}
        <path
          d="M42.5 10.5C43.2 9.2 42.3 7.5 40.8 7.5H32.8C31.9 7.5 31.1 8 30.7 8.8L20.5 29.8L24 38.7C24.7 39.9 26.5 39.9 27.1 38.7L42.5 10.5Z"
          fill="url(#vyora-right-wing)"
        />
        {/* Inner luminous facet */}
        <path
          d="M21 28.5L26 20L30.2 28.2L26.5 38.4C25.9 39.6 24.2 39.7 23.5 38.6L21 28.5Z"
          fill="url(#vyora-fold)"
        />
      </svg>

      <span className={cn(textSize, 'font-extrabold tracking-tight leading-none')}>
        <span className="text-[#111827]">VYORA</span>{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED]">
          AI
        </span>
      </span>
    </div>
  );
};
