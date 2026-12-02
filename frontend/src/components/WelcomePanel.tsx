import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Zap, Lightbulb, Code2 } from 'lucide-react';
import { AiChipIllustration } from './common/AiChipIllustration';

const FEATURE_CARDS = [
  {
    title: 'Smart Conversations',
    description: 'Get instant, helpful answers.',
    icon: MessageCircle,
    iconBg: 'from-[#3B82F6] to-[#6366F1]',
  },
  {
    title: 'Faster Productivity',
    description: 'Do more in less time.',
    icon: Zap,
    iconBg: 'from-[#6366F1] to-[#8B5CF6]',
  },
  {
    title: 'Creative Thinking',
    description: 'Turn ideas into reality.',
    icon: Lightbulb,
    iconBg: 'from-[#8B5CF6] to-[#6366F1]',
  },
  {
    title: 'Coding Assistance',
    description: 'Write, debug and learn.',
    icon: Code2,
    iconBg: 'from-[#2563EB] to-[#60A5FA]',
  },
] as const;

export const WelcomePanel: React.FC = () => {
  return (
    <div className="relative flex flex-col justify-center py-0.5 sm:py-2 lg:pr-4">
      {/* Headline & Supporting Copy */}
      <div className="text-center lg:text-left">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-[1.4rem] min-[400px]:text-2xl sm:text-4xl lg:text-[2.45rem] xl:text-[2.75rem] font-extrabold leading-[1.16] tracking-tight text-[#111827]"
        >
          Your Ideas. Our Intelligence.
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#8B5CF6]">
            Endless Possibilities.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-2 sm:mt-3 text-slate-600 text-xs sm:text-sm lg:text-[15px] leading-relaxed max-w-md mx-auto lg:mx-0"
        >
          Chat, create, learn and explore with{' '}
          <strong className="font-semibold text-[#111827]">VYORA AI</strong> — your intelligent AI companion.
        </motion.p>
      </div>

      {/* 2x2 Frosted Feature Cards Grid — Compact 2-col on mobile (>=360px) so AuthCard stays near the fold */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.16 }}
        className="mt-3.5 sm:mt-5 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 sm:gap-3 max-w-xl mx-auto lg:mx-0 w-full"
      >
        {FEATURE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="group min-w-0 flex items-center gap-2.5 sm:gap-3 px-2.5 py-2 sm:px-3.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-md border border-white/95 shadow-[0_6px_22px_-8px_rgba(37,99,235,0.14)] hover:bg-white/95 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div
                className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br ${card.iconBg} text-white flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(79,70,229,0.28)] group-hover:scale-105 transition-transform`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="min-w-0 flex-1 text-left">
                <h2 className="text-[11px] sm:text-[13px] font-bold text-[#111827] leading-tight">
                  {card.title}
                </h2>
                <p className="text-[10px] sm:text-[11px] text-slate-500 leading-snug mt-0.5">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Bottom Glowing 3D AI Chip Illustration */}
      <div className="hidden lg:block mt-2 xl:mt-4">
        <AiChipIllustration />
      </div>
    </div>
  );
};
