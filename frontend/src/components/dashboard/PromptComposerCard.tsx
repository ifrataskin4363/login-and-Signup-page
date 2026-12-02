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
      <SurfaceCard elevated className="relative overflow-hidden p-5 sm:p-7">
        {/* Subtle ambient glows matching existing Login design */}
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-brand-400/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-sky-400/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-2">
              <Badge variant="brand" icon={<Sparkles className="w-3.5 h-3.5 text-brand-600" />}>
                VYORA AI ASSISTANT
              </Badge>

              <h1 className="text-xl sm:text-3xl font-bold text-slate-900 tracking-tight break-words">
                Welcome back,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-blue-600 to-sky-600">
                  {userName || 'Developer'}
                </span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                Your workspace for debugging code, drafting documentation, learning new concepts, and organizing technical threads in one place.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate(ROUTES.CHAT, { state: { isNewChat: true } })}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-50 hover:bg-brand-100 border border-brand-200/80 text-brand-700 text-xs font-semibold transition-all shrink-0 self-start sm:self-center"
            >
              <span>Open AI Assistant</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Interactive Prompt Launcher */}
          <form onSubmit={handleLaunchChat} className="space-y-2">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-2xl bg-white border border-slate-200/90 shadow-brand-subtle focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10 transition-all">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Ask Vyora AI to explain code, draft notes, or brainstorm an architecture..."
                aria-label="Prompt Vyora AI"
                className="flex-1 min-w-0 bg-transparent px-3 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white text-xs sm:text-sm font-semibold shadow-brand-button transition-all shrink-0 active:scale-[0.99]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Start Chat</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-400 px-1">
              Dashboard UI preview — live AI replies will be powered by FastAPI + Google Gemini in Milestone 08.
            </p>
          </form>
        </div>
      </SurfaceCard>
    </motion.div>
  );
};
