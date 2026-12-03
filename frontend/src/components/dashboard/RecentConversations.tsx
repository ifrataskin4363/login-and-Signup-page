import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Clock, ArrowRight, Sparkles, Trash2 } from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../hooks/useAuth';
import { formatDisplayDate } from '../../utils/formatters';
import {
  deleteUserConversation,
  useUserConversations,
  type WorkspaceConversation,
} from '../../utils/workspaceStorage';

export const RecentConversations: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const conversations = useUserConversations(user?.id);

  const handleOpenConversation = (item: WorkspaceConversation) => {
    navigate(ROUTES.CHAT, {
      state: {
        conversationId: item.id,
        initialPrompt: item.preview,
        selectedAction: item.title,
      },
    });
  };

  const handleDeleteConversation = (id: string) => {
    deleteUserConversation(user?.id, id);
  };

  return (
    <section aria-labelledby="recent-conversations-heading" className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="recent-conversations-heading"
          className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900"
        >
          Recent Conversations
        </h2>

        <button
          type="button"
          onClick={() => navigate(ROUTES.HISTORY)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {conversations.length === 0 ? (
        <SurfaceCard className="p-6 sm:p-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center mx-auto mb-3 shadow-2xs">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            No conversations yet
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Your saved conversations will appear here as soon as you start chatting in VYORA AI.
          </p>
          <button
            type="button"
            onClick={() => navigate(ROUTES.CHAT, { state: { isNewChat: true } })}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-brand-button transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start First Conversation</span>
          </button>
        </SurfaceCard>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {conversations.slice(0, 6).map((item) => (
            <SurfaceCard
              key={item.id}
              className="group p-4 flex flex-col justify-between gap-3 hover:border-brand-300/80 hover:shadow-md transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{item.title}</h3>
                  <button
                    type="button"
                    onClick={() => handleDeleteConversation(item.id)}
                    aria-label={`Delete conversation ${item.title}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                {item.preview ? (
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {item.preview}
                  </p>
                ) : null}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span>{formatDisplayDate(item.updatedAt)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenConversation(item)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                >
                  <span>Open</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </SurfaceCard>
          ))}
        </div>
      )}
    </section>
  );
};
