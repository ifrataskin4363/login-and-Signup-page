import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden p-8 sm:p-12 md:p-14 rounded-3xl bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED] text-white shadow-[0_24px_60px_-15px_rgba(37,99,235,0.45)] text-center">
          {/* Subtle Ambient Highlights */}
          <div
            className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-sky-300/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs font-semibold text-white">
              <Sparkles className="w-3.5 h-3.5" />
              <span>VYORA AI Workspace</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.12] tracking-tight">
              Your Next Big Idea
              <span className="block text-blue-100">Starts With VYORA AI.</span>
            </h2>

            <p className="text-sm sm:text-base text-blue-50/90 leading-relaxed max-w-xl mx-auto">
              Step into a smarter way of thinking, creating and exploring.
            </p>

            <div className="pt-2">
              <Link
                to={ROUTES.SIGNUP}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-xl bg-white text-[#1D4ED8] hover:bg-blue-50 text-sm font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
