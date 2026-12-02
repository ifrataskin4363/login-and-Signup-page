import React from 'react';
import { useNavigate } from 'react-router-dom';
import { History as HistoryIcon, Sparkles, ArrowLeft } from 'lucide-react';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { Badge } from '../components/ui/Badge';
import { ROUTES } from '../constants/routes';

export const History: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <Badge variant="brand" icon={<HistoryIcon className="w-3.5 h-3.5 text-brand-600" />}>
            CONVERSATIONS
          </Badge>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Chat History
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

      <SurfaceCard elevated className="p-8 sm:p-10 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center mx-auto shadow-2xs">
          <HistoryIcon className="w-6 h-6" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          No Saved Conversations Yet
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          Searchable, persistent user-owned conversation threads stored in PostgreSQL will be added in <strong>Milestone 09</strong>.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => navigate(ROUTES.CHAT, { state: { isNewChat: true } })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-brand-button transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open AI Assistant</span>
          </button>
        </div>
      </SurfaceCard>
    </div>
  );
};
