import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Bot, Code2, CheckCircle2, PenTool, BookOpen } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { SurfaceCard } from '../ui/SurfaceCard';
import { ROUTES } from '../../constants/routes';

export const LandingHero: React.FC = () => {
  const handleExploreFeatures = () => {
    const el = document.getElementById('features');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Bold Hero Messaging & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6 min-w-0 text-center lg:text-left space-y-5"
        >
          <div className="flex justify-center lg:justify-start">
            <Badge variant="brand" icon={<Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />}>
              Your Intelligent AI Workspace
            </Badge>
          </div>

          <h1 className="text-[2rem] min-[400px]:text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold text-[#111827] leading-[1.09] tracking-tight">
            Your Ideas Deserve
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#8B5CF6]">
              a Smarter Workspace.
            </span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-md sm:max-w-xl mx-auto lg:mx-0">
            Think smarter, create faster and explore endless possibilities with VYORA AI.
          </p>

          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
            <Link
              to={ROUTES.SIGNUP}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#4F46E5] hover:brightness-105 text-white text-sm font-semibold shadow-brand-button hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={handleExploreFeatures}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-brand-50/70 hover:border-brand-300 hover:text-[#2563EB] text-sm font-semibold shadow-2xs hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Features</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Floating AI Workspace Visual & Message Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-6 min-w-0 relative pt-4 pb-4"
        >
          {/* Subtle Blue & Violet Glow Effects */}
          <div
            className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#2563EB]/20 via-[#8B5CF6]/15 to-sky-300/20 blur-2xl pointer-events-none"
            aria-hidden="true"
          />

          {/* Floating AI Card — Top Right */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-brand-100 shadow-brand-card absolute -top-5 right-4 z-20"
          >
            <span className="w-8 h-8 rounded-xl bg-brand-50 text-[#2563EB] flex items-center justify-center">
              <Code2 className="w-4 h-4" />
            </span>
            <div className="text-left">
              <p className="text-xs font-bold text-[#111827] leading-none">Coding &amp; Writing</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Focused AI Workspace</p>
            </div>
          </motion.div>

          <SurfaceCard elevated className="relative z-10 p-5 sm:p-6 rounded-3xl border border-brand-100/90 bg-white/95">
            {/* Window Header */}
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#8B5CF6] text-white flex items-center justify-center shadow-brand-subtle">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">VYORA AI Assistant</p>
                  <p className="text-[11px] text-slate-500">Workspace Interface</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 text-[#2563EB] text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                Preview
              </span>
            </div>

            {/* AI Message Preview */}
            <div className="space-y-3.5 text-left">
              <div className="flex justify-end">
                <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white text-xs sm:text-sm shadow-brand-subtle">
                  How can I organize my ideas, notes, and code in one AI workspace?
                </div>
              </div>

              <div className="p-4 rounded-2xl rounded-tl-sm bg-[#F8FAFC] border border-slate-200/80 space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold text-[#111827]">
                  Switch seamlessly across specialized workspace tools:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    <span>
                      <strong className="text-slate-800">Writing Studio</strong> for polished emails &amp; drafts
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" />
                    <span>
                      <strong className="text-slate-800">Coding Assistant</strong> for clean architecture &amp; debugging
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Status Strip */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                <PenTool className="w-3.5 h-3.5 text-[#2563EB]" />
                Conversations • Writing • Coding • Learning
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-[#2563EB] font-semibold">
                VYORA AI
              </span>
            </div>
          </SurfaceCard>

          {/* Floating AI Card — Bottom Left */}
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-brand-100 shadow-brand-card absolute -bottom-2 left-4 z-20"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span className="text-[11px] font-bold text-[#111827]">
              Structured Learning &amp; Answers
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
