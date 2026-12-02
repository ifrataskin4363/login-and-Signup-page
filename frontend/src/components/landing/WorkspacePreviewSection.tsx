import React from 'react';
import { LayoutDashboard, Sparkles, History, User, Settings, Plus, Send } from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';
import { VyoraLogo } from '../common/VyoraLogo';

const SIDEBAR_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, active: false },
  { label: 'AI Assistant', icon: Sparkles, active: true },
  { label: 'Chat History', icon: History, active: false },
  { label: 'Profile', icon: User, active: false },
  { label: 'Settings', icon: Settings, active: false },
] as const;

export const WorkspacePreviewSection: React.FC = () => {
  return (
    <section className="py-10 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            Workspace Preview
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111827] tracking-tight">
            Meet Your Intelligent Workspace
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Bring your questions, ideas and creativity together in one simple AI workspace.
          </p>
        </div>

        {/* Visual UI Mockup (Static Preview Only) */}
        <SurfaceCard elevated className="overflow-hidden rounded-2xl sm:rounded-3xl border border-brand-100 bg-white/95">
          {/* Mock Window Top Bar */}
          <div className="px-4 sm:px-6 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            </div>
            <span className="text-[11px] font-semibold text-slate-500 truncate">
              VYORA AI Workspace Preview
            </span>
            <span className="text-[11px] font-medium text-[#2563EB] shrink-0">Preview</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[340px]">
            {/* Left Sidebar Preview */}
            <div className="md:col-span-4 lg:col-span-3 min-w-0 border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/50 p-3.5 sm:p-4 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between md:justify-start gap-2">
                <VyoraLogo size="sm" />
                <span className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white text-[11px] font-semibold">
                  <Plus className="w-3 h-3" />
                  New Chat
                </span>
              </div>

              <div className="hidden md:inline-flex w-full items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white text-xs font-semibold shadow-2xs">
                <Plus className="w-3.5 h-3.5" />
                <span>New Chat</span>
              </div>

              <div className="flex flex-wrap md:flex-col gap-1.5 md:gap-1">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`inline-flex md:flex items-center gap-2 px-2.5 md:px-3 py-1.5 md:py-2 rounded-xl text-[11px] sm:text-xs font-medium ${
                        item.active
                          ? 'bg-brand-50 text-[#2563EB] border border-brand-200/70 font-semibold'
                          : 'text-slate-600 bg-white/60 md:bg-transparent border border-slate-200/60 md:border-transparent'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Chat Area Preview */}
            <div className="md:col-span-8 lg:col-span-9 min-w-0 p-4 sm:p-6 flex flex-col justify-between gap-5 bg-white">
              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="max-w-md px-3.5 sm:px-4 py-2.5 rounded-2xl rounded-tr-sm bg-[#2563EB] text-white text-xs sm:text-sm shadow-2xs">
                    Summarize the key steps to deploy a React Vite frontend cleanly.
                  </div>
                </div>

                <div className="max-w-xl p-3.5 sm:p-4 rounded-2xl rounded-tl-sm bg-[#F8FAFC] border border-slate-200/80 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <p className="font-semibold text-[#111827]">
                    Here is a simple deployment checklist:
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600">
                    <li>Verify your production build runs cleanly with zero TypeScript errors.</li>
                    <li>Configure SPA route rewrites so refreshes on sub-routes work smoothly.</li>
                    <li>Store environment variables securely in your hosting dashboard.</li>
                  </ol>
                </div>
              </div>

              {/* Static Read-Only Visual Input Bar */}
              <div className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2 rounded-2xl border border-slate-200 bg-slate-50/70 text-xs text-slate-400">
                <span className="truncate">Ask VYORA AI anything...</span>
                <span
                  className="w-8 h-8 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Send className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
};
