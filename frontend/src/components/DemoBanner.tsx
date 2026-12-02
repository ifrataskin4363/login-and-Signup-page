import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { KeyRound, Sparkles } from 'lucide-react';

interface DemoBannerProps {
  onFillDemo?: (credentials: { email: string; password: string }) => void;
}

export const DemoBanner: React.FC<DemoBannerProps> = ({ onFillDemo }) => {
  const { isDemoMode, fillDemoCredentials } = useAuth();

  if (!isDemoMode) return null;

  const handleAutofill = () => {
    const creds = fillDemoCredentials();
    if (onFillDemo) {
      onFillDemo(creds);
    }
  };

  return (
    <div className="w-full mb-3.5 p-2 sm:p-2.5 rounded-xl bg-slate-50/90 border border-slate-200/90 text-xs flex flex-col sm:flex-row items-center justify-between gap-2 transition-all">
      <div className="flex items-center gap-2 text-slate-600 text-[11px] sm:text-xs">
        <span className="w-6 h-6 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
          <KeyRound className="w-3.5 h-3.5" />
        </span>
        <span className="font-medium text-slate-700">
          Demo Account: <code className="text-brand-700 font-mono font-semibold">alex@vyora.io</code>
        </span>
      </div>

      {onFillDemo && (
        <button
          type="button"
          onClick={handleAutofill}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-brand-50 border border-slate-200 hover:border-brand-300 text-brand-700 font-semibold text-[11px] shadow-2xs hover:shadow-xs transition-all w-full sm:w-auto shrink-0 active:scale-[0.98]"
        >
          <Sparkles className="w-3 h-3 text-brand-600" />
          <span>Autofill</span>
        </button>
      )}
    </div>
  );
};
