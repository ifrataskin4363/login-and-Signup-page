import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';
import { ROUTES } from '../../constants/routes';

export const FinalCtaSection: React.FC = () => {
  return (
    <section className="py-10 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SurfaceCard
          elevated
          className="relative overflow-hidden p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl border border-brand-200/80 bg-gradient-to-br from-white via-[#F0F6FF] to-[#EBF3FE] text-center space-y-5"
        >
          <div
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-brand-400/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-sky-400/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111827] tracking-tight">
              Ready to Explore What&apos;s Possible?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Start your AI journey with VYORA AI today.
            </p>
            <div className="pt-2">
              <Link
                to={ROUTES.SIGNUP}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] via-blue-600 to-[#1D4ED8] hover:from-brand-500 hover:to-brand-600 text-white text-sm font-semibold shadow-brand-button hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
};
