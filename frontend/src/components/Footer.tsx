import React from 'react';
import { Shield, Lock, CheckCircle2 } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full py-2 sm:py-2.5 px-3 sm:px-6 text-center text-xs text-slate-500 border-t border-slate-200/80 mt-auto bg-white/70 backdrop-blur-md shrink-0">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-md bg-brand-600 text-white flex items-center justify-center shrink-0">
            <Shield className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          </div>
          <span className="font-bold text-slate-900 text-xs">Vyora</span>
          <span className="text-slate-400 hidden xs:inline">•</span>
          <span className="text-[11px] sm:text-xs hidden xs:inline">Enterprise Cloud Identity & Access</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-y-1 gap-x-2.5 text-[11px] sm:text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
            <span>Systems Normal</span>
          </span>
          <span className="text-slate-300 hidden xs:inline">•</span>
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-slate-400 shrink-0" />
            <span>256-bit Encrypted</span>
          </span>
          <span className="text-slate-300 hidden xs:inline">•</span>
          <span>© {CURRENT_YEAR} Vyora</span>
        </div>
      </div>
    </footer>
  );
};
