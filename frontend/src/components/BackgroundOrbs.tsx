import React from 'react';
import { motion } from 'framer-motion';

interface BackgroundOrbsProps {
  variant?: 'workspace' | 'auth';
}

export const BackgroundOrbs: React.FC<BackgroundOrbsProps> = ({ variant = 'workspace' }) => {
  if (variant === 'auth') {
    return (
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* Base Light Lavender & White Futuristic Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 100% at 15% 20%, #FFFFFF 0%, #F5F7FF 38%, #EEF0FF 68%, #DCE4FF 100%)',
          }}
        />

        {/* Soft Electric Blue & Violet Top-Right Glow */}
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.65, 0.8, 0.65] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 -right-24 w-[620px] h-[620px] rounded-full bg-gradient-to-br from-[#2563EB]/30 via-[#8B5CF6]/25 to-transparent blur-3xl"
        />

        {/* Soft Lavender-Blue Mid Aura */}
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -14, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] right-[22%] w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-[#8B5CF6]/20 via-[#60A5FA]/20 to-transparent blur-3xl"
        />

        {/* Top-Right Luminous Curved Ring */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="auth-wave-primary" x1="0%" y1="100%" x2="85%" y2="0%">
              <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.88" />
              <stop offset="45%" stopColor="#2563EB" stopOpacity="0.65" />
              <stop offset="78%" stopColor="#8B5CF6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#EEF0FF" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="auth-wave-secondary" x1="0%" y1="100%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="auth-top-arc" x1="70%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Sweeping Top-Right Futuristic Ribbon Curve */}
          <path
            d="M890 -30 C950 180, 1140 280, 1470 250 L1470 -30 Z"
            fill="url(#auth-wave-secondary)"
            opacity="0.35"
          />
          <path
            d="M935 -20 C985 165, 1165 255, 1460 225"
            stroke="url(#auth-top-arc)"
            strokeWidth="2.5"
            fill="none"
          />

          {/* Bottom-Left Sweeping Electric Blue & Violet Gradient Waves */}
          <path
            d="M-40 620 C170 595, 290 735, 560 795 C840 855, 1160 725, 1480 615 L1480 940 L-40 940 Z"
            fill="url(#auth-wave-secondary)"
          />
          <path
            d="M-40 695 C140 660, 270 795, 520 845 C735 888, 920 830, 1150 925 L-40 925 Z"
            fill="url(#auth-wave-primary)"
          />
          <path
            d="M-30 695 C140 662, 275 796, 520 845 C680 877, 830 845, 995 885"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* Subtle 4-point sparkle accents */}
        <svg viewBox="0 0 24 24" className="absolute top-[14%] left-[52%] w-4 h-4 text-white/90 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]" fill="currentColor">
          <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
        </svg>
        <svg viewBox="0 0 24 24" className="hidden lg:block absolute bottom-[8%] right-[6%] w-3.5 h-3.5 text-white/80" fill="currentColor">
          <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Light modern gradient mesh base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] via-[#F0F6FF] to-[#EBF3FE] opacity-95" />

      {/* Primary Luminous Royal Blue Orb (Top Right) */}
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -25, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-brand-400/25 via-blue-500/15 to-transparent blur-3xl"
      />

      {/* Cyan & Sky Blue Ambient Orb (Bottom Left) */}
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute -bottom-32 -left-28 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-sky-400/20 via-brand-300/15 to-transparent blur-3xl"
      />

      {/* Soft Indigo / Cobalt Accent (Center Right) */}
      <motion.div
        animate={{
          x: [0, 25, 0],
          y: [0, 15, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute top-1/3 right-12 w-96 h-96 rounded-full bg-gradient-to-br from-indigo-400/15 via-blue-400/10 to-transparent blur-3xl"
      />

      {/* Subtle crisp modern grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(#1D4ED8 1.5px, transparent 1.5px)`,
          backgroundSize: '32px 32px',
        }}
      />
    </div>
  );
};
