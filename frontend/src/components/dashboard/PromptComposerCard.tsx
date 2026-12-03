import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Send, ArrowRight } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { SurfaceCard } from '../ui/SurfaceCard';
import { ROUTES } from '../../constants/routes';

interface PromptComposerCardProps {
  userName?: string;
}

export const PromptComposerCard: React.FC<PromptComposerCardProps> = ({ userName }) => {
  const navigate = useNavigate();
  const [promptInput, setPromptInput] = useState('');

  const handleLaunchChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = promptInput.trim();
    navigate(ROUTES.CHAT, {
      state: {
        initialPrompt: trimmed || undefined,
        isNewChat: true,
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <SurfaceCard
        elevated
        className="relative overflow-hidden border-brand-100/90 bg-gradient-to-br from-white via-white to-brand-50/60 p-6 sm:p-8"
      >
        {/* Subtle ambient glows matching VYORA AI design identity */}
        <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-brand-400/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-16 w-56 h-56 rounded-full bg-violet-400/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2.5">
              <Badge variant="brand" icon={<Sparkles className="w-3.5 h-3.5 text-brand-600" />}>
                VYORA AI WORKSPACE
              </Badge>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight break-words">
                Welcome Back,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-blue-600 to-violet-600">
                  {userName || 'there'}
                </span>
                !
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                What would you like to work on today?
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate(ROUTES.CHAT, { state: { isNewChat: true } })}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-50 hover:bg-brand-100 border border-brand-200/80 text-brand-700 text-xs sm:text-sm font-semibold transition-all shrink-0 self-start"
            >
              <span>Open AI Assistant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Large Premium AI Prompt Input Card */}
          <form onSubmit={handleLaunchChat} className="space-y-2">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-slate-900/5 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10 transition-all">
              <div className="hidden sm:flex w-10 h-10 rounded-xl bg-gradient-to-br from-brand-50 to-violet-50 border border-brand-100 text-brand-600 items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>

              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Ask anything or start creating something amazing..."
                aria-label="Ask VYORA AI"
                className="flex-1 min-w-0 bg-transparent px-2.5 sm:px-2 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 via-blue-600 to-violet-600 hover:from-brand-500 hover:to-violet-500 text-white text-xs sm:text-sm font-semibold shadow-brand-button transition-all shrink-0 active:scale-[0.99]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Start Chat</span>
              </button>
            </div>
          </form>
        </div>
      </SurfaceCard>
    </motion.div>
  );
};
