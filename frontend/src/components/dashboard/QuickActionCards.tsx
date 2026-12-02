import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquarePlus, PenTool, BookOpen, Code2, ArrowUpRight } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export interface QuickActionItem {
  id: string;
  title: string;
  description: string;
  starterPrompt: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBgClass: string;
  iconTextClass: string;
}

const QUICK_ACTIONS: readonly QuickActionItem[] = [
  {
    id: 'ask-anything',
    title: 'Ask Anything',
    description: 'Get structured answers, comparisons, and quick reasoning.',
    starterPrompt: 'Compare REST APIs vs GraphQL for a growing SaaS web app.',
    icon: MessageSquarePlus,
    iconBgClass: 'bg-brand-50',
    iconTextClass: 'text-brand-600',
  },
  {
    id: 'write-content',
    title: 'Write Content',
    description: 'Draft clear READMEs, technical summaries, or polished emails.',
    starterPrompt: 'Draft a clear project README overview for a React and FastAPI AI app.',
    icon: PenTool,
    iconBgClass: 'bg-sky-50',
    iconTextClass: 'text-sky-600',
  },
  {
    id: 'learn-something',
    title: 'Learn Something',
    description: 'Break down complex engineering topics step by step.',
    starterPrompt: 'Explain how JWT authentication and password hashing work step by step.',
    icon: BookOpen,
    iconBgClass: 'bg-indigo-50',
    iconTextClass: 'text-indigo-600',
  },
  {
    id: 'coding-help',
    title: 'Coding Help',
    description: 'Debug TypeScript/Python errors and design clean functions.',
    starterPrompt: 'Help me structure a clean FastAPI router with Pydantic validation.',
    icon: Code2,
    iconBgClass: 'bg-emerald-50',
    iconTextClass: 'text-emerald-600',
  },
];

export const QuickActionCards: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectAction = (action: QuickActionItem) => {
    navigate(ROUTES.CHAT, {
      state: {
        selectedAction: action.title,
        initialPrompt: action.starterPrompt,
      },
    });
  };

  return (
    <section aria-labelledby="quick-actions-heading" className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 id="quick-actions-heading" className="text-sm sm:text-base font-bold text-slate-900">
          Quick Actions
        </h2>
        <span className="text-[11px] text-slate-500">Pick a workflow to open AI Assistant</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {QUICK_ACTIONS.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.id}
              type="button"
              onClick={() => handleSelectAction(action)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              className="group min-w-0 text-left p-4 rounded-2xl glass-panel shadow-brand-subtle hover:shadow-brand-card hover:border-brand-300/80 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <div
                  className={`w-10 h-10 rounded-xl ${action.iconBgClass} ${action.iconTextClass} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-brand-600 transition-colors shrink-0" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">
                  {action.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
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
