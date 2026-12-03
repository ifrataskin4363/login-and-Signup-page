import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, PenTool, Code2, BookOpen, ArrowUpRight } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export interface QuickActionItem {
  id: string;
  title: string;
  description: string;
  to: string;
  starterPrompt?: string;
  icon: React.ComponentType<{ className?: string }>;
  iconGradientClass: string;
}

const QUICK_ACTIONS: readonly QuickActionItem[] = [
  {
    id: 'ask-ai',
    title: 'Ask AI',
    description: 'Start an intelligent conversation, explore ideas, or get structured answers.',
    to: ROUTES.CHAT,
    starterPrompt: 'Help me organize my top priorities and outline an action plan.',
    icon: Sparkles,
    iconGradientClass: 'from-brand-600 to-blue-500',
  },
  {
    id: 'write-something',
    title: 'Write Something',
    description: 'Draft articles, product notes, or crisp emails in your Writing Studio.',
    to: ROUTES.WRITING_STUDIO,
    icon: PenTool,
    iconGradientClass: 'from-violet-600 to-brand-600',
  },
  {
    id: 'help-me-code',
    title: 'Help Me Code',
    description: 'Debug errors, plan APIs, and refactor code in the Coding Assistant.',
    to: ROUTES.CODING_ASSISTANT,
    icon: Code2,
    iconGradientClass: 'from-blue-600 to-sky-500',
  },
  {
    id: 'learn-something-new',
    title: 'Learn Something New',
    description: 'Break down complex subjects step by step inside Learning Space.',
    to: ROUTES.LEARNING_SPACE,
    icon: BookOpen,
    iconGradientClass: 'from-indigo-600 to-violet-500',
  },
];

export const QuickActionCards: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectAction = (action: QuickActionItem) => {
    if (action.to === ROUTES.CHAT) {
      navigate(action.to, {
        state: {
          selectedAction: action.title,
          initialPrompt: action.starterPrompt,
        },
      });
      return;
    }
    navigate(action.to);
  };

  return (
    <section aria-labelledby="quick-actions-heading" className="space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <h2
          id="quick-actions-heading"
          className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900"
        >
          Quick Actions
        </h2>
        <span className="text-xs text-slate-500">Jump straight into a workspace mode</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {QUICK_ACTIONS.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.id}
              type="button"
              onClick={() => handleSelectAction(action)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: index * 0.05 }}
              className="group min-w-0 h-full text-left p-5 rounded-2xl bg-white/95 border border-slate-200/85 shadow-brand-subtle hover:shadow-xl hover:shadow-brand-600/10 hover:border-brand-300/90 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${action.iconGradientClass} text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-600/15 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-brand-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-brand-700 transition-colors">
                  {action.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {action.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
