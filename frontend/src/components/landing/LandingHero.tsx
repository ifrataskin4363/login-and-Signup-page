import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Bot, Code2, CheckCircle2 } from 'lucide-react';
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
    <section id="hero" className="relative pt-8 pb-12 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        {/* Left Column: Hero Messaging & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6 min-w-0 text-center lg:text-left space-y-4 sm:space-y-5"
        >
          <div className="flex justify-center lg:justify-start">
            <Badge variant="brand" icon={<Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />}>
              Your Intelligent AI Workspace
            </Badge>
          </div>

          <h1 className="text-[1.85rem] min-[400px]:text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-[#111827] leading-[1.12] tracking-tight">
            Your AI. Your Ideas.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#3B82F6]">
              Your Possibilities.
            </span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-md sm:max-w-xl mx-auto lg:mx-0">
            Discover a smarter way to think, create, learn and explore with VYORA AI.
          </p>

          <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
            <Link
              to={ROUTES.SIGNUP}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] via-blue-600 to-[#1D4ED8] hover:from-brand-500 hover:to-brand-600 text-white text-sm font-semibold shadow-brand-button hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={handleExploreFeatures}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-brand-50/70 hover:border-brand-300 hover:text-[#2563EB] text-sm font-semibold shadow-2xs hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Features</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Floating AI Assistant Preview */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-6 min-w-0 relative"
        >
          {/* Subtle Ambient Glow */}
          <div
            className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#2563EB]/15 via-sky-400/15 to-blue-200/20 blur-2xl pointer-events-none"
            aria-hidden="true"
          />

          <SurfaceCard elevated className="relative p-4 sm:p-6 rounded-3xl border border-brand-100/90 bg-white/95">
            {/* Window Header */}
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#2563EB] to-sky-500 text-white flex items-center justify-center shadow-brand-subtle">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">VYORA AI Assistant</p>
                  <p className="text-[11px] text-slate-500">Workspace Preview</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 text-[#2563EB] text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                Visual Preview
              </span>
            </div>

            {/* Sample Conversation Preview */}
            <div className="space-y-3.5 text-left">
              <div className="flex justify-end">
                <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white text-xs sm:text-sm shadow-brand-subtle">
                  How should I organize components in a scalable React + TypeScript project?
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl rounded-tl-sm bg-slate-50/90 border border-slate-200/80 space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold text-[#111827]">
                  Organize by shared UI primitives and domain features:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    <span>
                      Keep reusable buttons and cards inside <code className="px-1.5 py-0.5 rounded bg-brand-50 text-[#1D4ED8] font-mono text-[11px]">components/ui</code>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    <span>
                      Group auth, chat, and history inside <code className="px-1.5 py-0.5 rounded bg-brand-50 text-[#1D4ED8] font-mono text-[11px]">features/</code>
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Floating Bottom Status Pills */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                <Code2 className="w-3.5 h-3.5 text-[#2563EB]" />
                Structured answers &amp; code clarity
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                Clean UI
              </span>
            </div>
          </SurfaceCard>
        </motion.div>
      </div>
    </section>
  );
};
