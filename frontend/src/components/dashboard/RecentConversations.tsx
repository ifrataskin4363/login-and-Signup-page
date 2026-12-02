import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Clock, ArrowRight, Sparkles, EyeOff, Eye } from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';
import { Badge } from '../ui/Badge';
import { ROUTES } from '../../constants/routes';

interface PreviewConversation {
  id: string;
  title: string;
  category: string;
  preview: string;
  updatedLabel: string;
}

const SAMPLE_CONVERSATIONS: readonly PreviewConversation[] = [
  {
    id: 'preview-1',
    title: 'React + FastAPI CORS Architecture',
    category: 'Coding Help',
    preview: 'Configuring environment-based CORS origins between Vite and FastAPI.',
    updatedLabel: 'UI Preview • Sample',
  },
  {
    id: 'preview-2',
    title: 'PostgreSQL Schema Design Checklist',
    category: 'Learn Something',
    preview: 'Primary keys, foreign key ownership constraints, and indexes.',
    updatedLabel: 'UI Preview • Sample',
  },
  {
    id: 'preview-3',
    title: 'LinkedIn Launch Post Draft',
    category: 'Write Content',
    preview: 'Sharing Milestone 03 SaaS dashboard architecture progress.',
    updatedLabel: 'UI Preview • Sample',
  },
];

export const RecentConversations: React.FC = () => {
  const navigate = useNavigate();
  const [showSamplePreview, setShowSamplePreview] = useState(true);

  const conversations = showSamplePreview ? SAMPLE_CONVERSATIONS : [];

  return (
    <section aria-labelledby="recent-conversations-heading" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 id="recent-conversations-heading" className="text-sm sm:text-base font-bold text-slate-900">
            Recent Conversations
          </h2>
          <Badge variant="neutral">Temporary UI Preview</Badge>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowSamplePreview((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
          >
            {showSamplePreview ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Preview Empty State</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Show Sample Previews</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate(ROUTES.HISTORY)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {conversations.length === 0 ? (
        <SurfaceCard className="p-6 sm:p-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center mx-auto mb-3 shadow-2xs">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="text-sm sm:text-base font-semibold text-slate-900">
            No conversations yet
          </h3>
          <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Your saved AI chats will appear here once conversation persistence is connected to PostgreSQL in Milestone 09.
          </p>
          <button
            type="button"
            onClick={() => navigate(ROUTES.CHAT, { state: { isNewChat: true } })}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-brand-button transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open AI Assistant</span>
          </button>
        </SurfaceCard>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {conversations.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                navigate(ROUTES.CHAT, {
                  state: {
                    selectedAction: item.category,
                    initialPrompt: item.preview,
                  },
                })
              }
              className="group min-w-0 text-left p-4 rounded-2xl glass-panel shadow-brand-subtle hover:shadow-brand-card hover:border-brand-300/80 transition-all flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-brand-50 text-brand-700 text-[10px] font-semibold">
                    {item.category}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand-600 transition-colors" />
                </div>
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-brand-700 transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {item.preview}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-400">
                <Clock className="w-3 h-3 shrink-0" />
                <span>{item.updatedLabel}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
