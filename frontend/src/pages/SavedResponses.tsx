import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Copy, Check, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/routes';
import { formatDisplayDate } from '../utils/formatters';
import {
  deleteUserSavedResponse,
  useUserSavedResponses,
  type SavedResponseItem,
} from '../utils/workspaceStorage';

export const SavedResponses: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const items = useUserSavedResponses(user?.id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    deleteUserSavedResponse(user?.id, id);
  };

  const handleCopy = async (item: SavedResponseItem) => {
    try {
      await navigator.clipboard.writeText(item.content);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1800);
    } catch {
      // Clipboard write may fail without secure context or permission.
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Badge variant="brand" icon={<Bookmark className="w-3.5 h-3.5" />}>
            Saved Knowledge
          </Badge>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Saved Responses
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Review, copy, or continue working on responses saved to your VYORA AI workspace.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(ROUTES.CHAT, { state: { isNewChat: true } })}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>Open AI Assistant</span>
        </button>
      </div>

      {items.length === 0 ? (
        <SurfaceCard className="p-8 sm:p-10 text-center">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center">
            <Bookmark className="w-6 h-6" />
          </div>
          <h2 className="mt-4 text-base sm:text-lg font-bold text-slate-900">
            No saved responses yet
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Bookmark helpful AI outputs during your conversations to keep important notes, drafts,
            and code snippets organized in one place.
          </p>
          <button
            type="button"
            onClick={() => navigate(ROUTES.CHAT, { state: { isNewChat: true } })}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 transition-colors"
          >
            <span>Start a conversation</span>
            <ArrowRight className="w-4 h-4 text-brand-600" />
          </button>
        </SurfaceCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <SurfaceCard key={item.id} className="p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral" className="capitalize">
                    {item.category}
                  </Badge>
                  <span className="text-[11px] font-medium text-slate-400">
                    {formatDisplayDate(item.savedAt)}
                  </span>
                </div>
                <h2 className="mt-3 text-base font-bold text-slate-900 line-clamp-1">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {item.content}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    navigate(ROUTES.CHAT, { state: { initialPrompt: item.content } })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700"
                >
                  <span>Continue in Chat</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    aria-label={`Copy ${item.title}`}
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </SurfaceCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedResponses;
