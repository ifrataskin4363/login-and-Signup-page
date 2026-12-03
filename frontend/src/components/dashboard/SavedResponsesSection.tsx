import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, ArrowRight, Trash2, Clock } from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';
import { Badge } from '../ui/Badge';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../hooks/useAuth';
import { formatDisplayDate } from '../../utils/formatters';
import {
  deleteUserSavedResponse,
  useUserSavedResponses,
} from '../../utils/workspaceStorage';

export const SavedResponsesSection: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const savedItems = useUserSavedResponses(user?.id);

  const handleDelete = (id: string) => {
    deleteUserSavedResponse(user?.id, id);
  };

  return (
    <section aria-labelledby="saved-responses-heading" className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="saved-responses-heading"
          className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900"
        >
          Saved Responses
        </h2>

        <button
          type="button"
          onClick={() => navigate(ROUTES.SAVED_RESPONSES)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors"
        >
          <span>View Saved</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {savedItems.length === 0 ? (
        <SurfaceCard className="p-6 text-center">
          <div className="w-11 h-11 rounded-2xl bg-violet-50 border border-violet-100 text-violet-600 flex items-center justify-center mx-auto mb-3">
            <Bookmark className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">No saved responses yet</h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Save useful AI answers, drafts, or code snippets from your sessions for quick access
            later.
          </p>
        </SurfaceCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {savedItems.slice(0, 3).map((item) => (
            <SurfaceCard
              key={item.id}
              className="p-4 flex flex-col justify-between gap-3 hover:border-brand-300/80 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral" className="capitalize">
                    {item.category}
                  </Badge>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Delete saved response ${item.title}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {item.content}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span>{formatDisplayDate(item.savedAt)}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate(ROUTES.CHAT, { state: { initialPrompt: item.content } })
                  }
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
