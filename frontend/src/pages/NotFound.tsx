import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/routes';

export const NotFound: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md glass-panel rounded-2xl p-6 sm:p-8 text-center shadow-brand-card">
        <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 text-brand-600 flex items-center justify-center mx-auto mb-4 shadow-brand-subtle">
          <ShieldAlert className="w-6 h-6" />
        </div>

        <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Error 404</p>
        <h1 className="mt-1.5 text-2xl font-bold text-slate-900 tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
          The page you requested does not exist or may have moved inside Vyora AI.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
          {user ? (
            <Link
              to={ROUTES.DASHBOARD}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#8B5CF6] hover:brightness-105 text-white text-xs font-semibold shadow-[0_10px_25px_-6px_rgba(79,70,229,0.45)] transition-all"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Go to Dashboard</span>
            </Link>
          ) : (
            <Link
              to={ROUTES.LOGIN}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#8B5CF6] hover:brightness-105 text-white text-xs font-semibold shadow-[0_10px_25px_-6px_rgba(79,70,229,0.45)] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
