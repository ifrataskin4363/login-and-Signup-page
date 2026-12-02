import React from 'react';
import { motion } from 'framer-motion';

/**
 * Glowing 3D isometric AI chip illustration surrounded by luminous orbital rings.
 */
export const AiChipIllustration: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="relative flex items-center justify-center w-full max-w-[340px] h-[145px] sm:h-[165px] mx-auto lg:mx-0 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Ambient floor glow */}
      <div className="absolute w-56 h-24 rounded-full bg-gradient-to-r from-[#2563EB]/30 via-[#8B5CF6]/35 to-[#60A5FA]/25 blur-2xl" />

      <motion.svg
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        viewBox="0 0 360 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full overflow-visible drop-shadow-[0_14px_28px_rgba(37,99,235,0.22)]"
      >
        <defs>
          <linearGradient id="ring-1" x1="25" y1="60" x2="335" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
            <stop offset="28%" stopColor="#93C5FD" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="ring-2" x1="45" y1="125" x2="315" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="70%" stopColor="#60A5FA" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="chip-top" x1="128" y1="36" x2="232" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="45%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="chip-inner" x1="138" y1="44" x2="220" y2="122" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#6366F1" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="chip-side" x1="125" y1="90" x2="225" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="55%" stopColor="#4338CA" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <filter id="soft-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {/* Back orbital ring */}
        <g transform="rotate(-12 180 94)">
          <ellipse
            cx="180"
            cy="94"
            rx="150"
            ry="34"
            stroke="url(#ring-1)"
            strokeWidth="2.4"
            strokeOpacity="0.85"
          />
          <ellipse
            cx="180"
            cy="94"
            rx="150"
            ry="34"
            stroke="#60A5FA"
            strokeWidth="5"
            strokeOpacity="0.18"
            filter="url(#soft-blur)"
          />
        </g>

        {/* Second tilted orbital ring */}
        <g transform="rotate(14 180 94)">
          <ellipse
            cx="180"
            cy="94"
            rx="132"
            ry="29"
            stroke="url(#ring-2)"
            strokeWidth="2"
            strokeOpacity="0.8"
          />
        </g>

        {/* 3D Isometric Chip Body */}
        <g transform="translate(180 86) rotate(-18) skewX(18)">
          {/* Chip pins (Top/Bottom/Left/Right) */}
          {[-28, -14, 0, 14, 28].map((offset) => (
            <React.Fragment key={offset}>
              <rect x={offset - 2} y="-56" width="4" height="10" rx="1.5" fill="#93C5FD" opacity="0.85" />
              <rect x={offset - 2} y="48" width="4" height="10" rx="1.5" fill="#A78BFA" opacity="0.85" />
              <rect x="-56" y={offset - 2} width="10" height="4" rx="1.5" fill="#93C5FD" opacity="0.85" />
              <rect x="46" y={offset - 2} width="10" height="4" rx="1.5" fill="#C4B5FD" opacity="0.85" />
            </React.Fragment>
          ))}

          {/* 3D extruded base depth */}
          <rect
            x="-46"
            y="-38"
            width="92"
            height="92"
            rx="18"
            fill="url(#chip-side)"
          />

          {/* Top glass plate */}
          <rect
            x="-46"
            y="-46"
            width="92"
            height="92"
            rx="18"
            fill="url(#chip-top)"
            stroke="#E0E7FF"
            strokeWidth="1.8"
          />

          {/* Inner beveled core */}
          <rect
            x="-34"
            y="-34"
            width="68"
            height="68"
            rx="12"
            fill="url(#chip-inner)"
            stroke="#FFFFFF"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />

          {/* Subtle top specular reflection */}
          <path
            d="M-32 -32 H26 L-32 10 Z"
            fill="#FFFFFF"
            fillOpacity="0.16"
          />

          {/* Crisp glowing AI text */}
          <text
            x="0"
            y="10"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="28"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="1.5"
          >
            AI
          </text>
        </g>

        {/* Subtle sparkle stars along rings */}
        <path
          d="M58 60 L60 66 L66 68 L60 70 L58 76 L56 70 L50 68 L56 66 Z"
          fill="#FFFFFF"
          opacity="0.95"
        />
        <path
          d="M302 52 L303.5 56.5 L308 58 L303.5 59.5 L302 64 L300.5 59.5 L296 58 L300.5 56.5 Z"
          fill="#FFFFFF"
          opacity="0.9"
        />
        <circle cx="292" cy="126" r="2.5" fill="#93C5FD" opacity="0.9" />
        <circle cx="96" cy="134" r="2" fill="#FFFFFF" opacity="0.85" />
      </motion.svg>
    </motion.div>
  );
};
