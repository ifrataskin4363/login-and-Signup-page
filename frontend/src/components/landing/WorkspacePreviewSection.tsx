import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Sparkles,
  History,
  PenTool,
  Code2,
  BookOpen,
  Bookmark,
  Plus,
  Send,
  Bot,
  MessageSquare,
} from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';
import { VyoraLogo } from '../common/VyoraLogo';

const SIDEBAR_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, active: false },
  { label: 'AI Assistant', icon: Sparkles, active: true },
  { label: 'Writing Studio', icon: PenTool, active: false },
  { label: 'Coding Assistant', icon: Code2, active: false },
  { label: 'Learning Space', icon: BookOpen, active: false },
  { label: 'Chat History', icon: History, active: false },
  { label: 'Saved Responses', icon: Bookmark, active: false },
] as const;

const PREVIEW_RECENT = [
  'React Layout Architecture',
  'REST API Error Patterns',
  'Study Notes: Indexing',
] as const;

export const WorkspacePreviewSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
            AI Workspace Preview
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#111827] leading-[1.14] tracking-tight">
            Meet Your AI Workspace.
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Everything you need to think, create, learn and work — all in one intelligent space.
          </p>
        </div>

        {/* Floating Wrapper Around Large Workspace Mockup */}
        <div className="relative">
          {/* Subtle Ambient Glow */}
          <div
            className="hidden sm:block absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#2563EB]/15 via-[#8B5CF6]/10 to-sky-300/15 blur-2xl pointer-events-none"
            aria-hidden="true"
          />

          {/* Floating UI Pill Top-Right */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/95 border border-brand-100 shadow-brand-card absolute -top-5 right-6 z-20"
          >
            <Sparkles className="w-4 h-4 text-[#2563EB]" />
            <span className="text-xs font-bold text-[#111827]">Unified AI Sidebar</span>
          </motion.div>

          {/* Visual UI Mockup (Static Preview Only — No Fake Backend Functionality) */}
          <SurfaceCard elevated className="relative z-10 overflow-hidden rounded-2xl sm:rounded-3xl border border-brand-100 bg-white/95">
            {/* Window Bar */}
            <div className="px-4 sm:px-6 py-3 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 truncate">
                VYORA AI — Workspace Preview
              </span>
              <span className="text-[11px] font-semibold text-[#2563EB] shrink-0">Visual Preview</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
              {/* Sidebar Navigation + Recent Conversations Preview */}
              <div className="md:col-span-4 lg:col-span-3 min-w-0 border-b md:border-b-0 md:border-r border-slate-100 bg-[#F8FAFC]/90 p-3.5 sm:p-4 space-y-4">
                <div className="flex items-center justify-between md:justify-start gap-2">
                  <VyoraLogo size="sm" />
                  <span className="md:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white text-[11px] font-semibold">
                    <Plus className="w-3 h-3" />
                    New Chat
                  </span>
                </div>

                <div className="hidden md:inline-flex w-full items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white text-xs font-semibold shadow-brand-subtle">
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
                            ? 'bg-brand-50 text-[#2563EB] border border-brand-200/80 font-semibold'
                            : 'text-slate-600 bg-white/70 md:bg-transparent border border-slate-200/60 md:border-transparent'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Recent Conversation List Preview inside Sidebar */}
                <div className="hidden md:block pt-3 border-t border-slate-200/70 space-y-1.5">
                  <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Recent Threads
                  </p>
                  {PREVIEW_RECENT.map((title) => (
                    <div
                      key={title}
                      className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] text-slate-500"
                    >
                      <MessageSquare className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">{title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Chat Conversation Interface Preview */}
              <div className="md:col-span-8 lg:col-span-9 min-w-0 p-4 sm:p-6 flex flex-col justify-between gap-5 bg-white">
                <div className="space-y-4">
                  {/* Top Active Chat Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-brand-50 text-[#2563EB] flex items-center justify-center">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#111827]">VYORA AI Assistant</p>
                        <p className="text-[11px] text-slate-500">Clean Conversation Interface</p>
                      </div>
                    </div>
                  </div>

                  {/* User Message Bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-md px-4 py-2.5 rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white text-xs sm:text-sm shadow-2xs">
                      Summarize the best structure for a scalable React + FastAPI web app.
                    </div>
                  </div>

                  {/* AI Response Bubble */}
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#2563EB] to-[#8B5CF6] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div className="max-w-xl p-4 rounded-2xl rounded-tl-sm bg-[#F8FAFC] border border-slate-200/80 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <p className="font-semibold text-[#111827]">
                        Keep responsibilities separated cleanly:
                      </p>
                      <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600">
                        <li>Modular UI primitives and feature directories inside React.</li>
                        <li>Typed API client communicating over REST with FastAPI.</li>
                        <li>Server-side validation, database models, and protected AI secrets.</li>
                      </ol>
                    </div>
                  </div>

                  {/* Visual Typing Indicator */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50/80 border border-brand-100 text-[11px] text-[#2563EB] font-medium">
                    <span>Ready for your next prompt</span>
                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                      <motion.span
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                        className="w-1.5 h-1.5 rounded-full bg-[#2563EB]"
                      />
                      <motion.span
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                        className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]"
                      />
                      <motion.span
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                        className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"
                      />
                    </span>
                  </div>
                </div>

                {/* Read-Only Message Input Bar Preview */}
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 text-xs text-slate-400">
                  <span className="truncate">Ask anything or start creating something amazing...</span>
                  <span
                    className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white inline-flex items-center justify-center shrink-0 shadow-2xs"
                    aria-hidden="true"
                  >
                    <Send className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </div>
    </section>
  );
};
