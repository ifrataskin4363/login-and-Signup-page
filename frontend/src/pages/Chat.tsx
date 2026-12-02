import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft, Info, Send, RotateCcw } from 'lucide-react';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { Badge } from '../components/ui/Badge';
import { ROUTES } from '../constants/routes';

interface ChatRouteState {
  initialPrompt?: string;
  selectedAction?: string;
  isNewChat?: boolean;
}

const ChatComposerForm: React.FC<{ initialPrompt: string }> = ({ initialPrompt }) => {
  const [draftPrompt, setDraftPrompt] = useState(initialPrompt);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const handleSubmitDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftPrompt.trim()) {
      setStatusNotice('Enter a prompt first. Live Gemini AI responses will be connected in Milestone 08.');
      return;
    }
    setStatusNotice(
      'Prompt drafted! Live AI responses are intentionally disabled until FastAPI + Google Gemini integration (Milestones 07–08).'
    );
  };

  return (
    <>
      {statusNotice && (
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
          {statusNotice}
        </div>
      )}

      <form onSubmit={handleSubmitDraft} className="space-y-3">
        <label htmlFor="vyora-chat-draft" className="block text-xs font-semibold text-slate-700">
          Prompt Composer
        </label>
        <textarea
          id="vyora-chat-draft"
          rows={4}
          value={draftPrompt}
          onChange={(e) => setDraftPrompt(e.target.value)}
          placeholder="Type your coding question, technical draft, or study prompt..."
          className="w-full rounded-xl glass-input p-3.5 text-sm text-slate-900 placeholder:text-slate-400 resize-y"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setDraftPrompt('');
              setStatusNotice(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Draft</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white text-xs sm:text-sm font-semibold shadow-brand-button transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Preview Send</span>
          </button>
        </div>
      </form>
    </>
  );
};

export const Chat: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const routeState = (location.state as ChatRouteState | null) || null;
  const initialPrompt = routeState?.isNewChat && !routeState?.initialPrompt ? '' : routeState?.initialPrompt || '';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge variant="brand" icon={<Sparkles className="w-3.5 h-3.5 text-brand-600" />}>
              AI ASSISTANT WORKSPACE
            </Badge>
            {routeState?.selectedAction && (
              <Badge variant="neutral">Mode: {routeState.selectedAction}</Badge>
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Vyora AI Assistant
          </h1>
        </div>

        <button
          type="button"
          onClick={() => navigate(ROUTES.DASHBOARD)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </button>
      </div>

      <SurfaceCard elevated className="p-5 sm:p-7 space-y-5">
        <div className="p-4 rounded-xl bg-brand-50/70 border border-brand-200/80 flex items-start gap-3 text-xs text-slate-700 leading-relaxed">
          <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-slate-900">
              AI Assistant Shell Ready (Milestone 03 Navigation Target)
            </p>
            <p className="mt-1 text-slate-600">
              Your prompt composer and selected workflow action carry cleanly into this view. Full multi-turn chat bubbles, safe Markdown code rendering, and real Google Gemini responses will be built in <strong>Milestones 07 &amp; 08</strong>.
            </p>
          </div>
        </div>

        <ChatComposerForm key={location.key} initialPrompt={initialPrompt} />
      </SurfaceCard>
    </div>
  );
};
