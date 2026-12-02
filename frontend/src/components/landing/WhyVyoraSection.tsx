import React from 'react';
import { CheckCircle2, Sparkles, Layout, MessageCircle, Sliders } from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';

const HIGHLIGHTS = [
  {
    title: 'Simple user experience',
    description: 'Navigate cleanly from sign-in to workspace without clutter.',
    icon: Sparkles,
  },
  {
    title: 'Clean AI workspace',
    description: 'Focused white-and-blue interface designed for long sessions.',
    icon: Layout,
  },
  {
    title: 'Easy conversations',
    description: 'Start fresh threads and revisit ideas effortlessly.',
    icon: MessageCircle,
  },
  {
    title: 'Modern interface',
    description: 'Responsive cards, crisp typography, and smooth transitions.',
    icon: CheckCircle2,
  },
  {
    title: 'Personalized user experience',
    description: 'Dedicated user accounts, profiles, and workspace settings.',
    icon: Sliders,
  },
] as const;

export const WhyVyoraSection: React.FC = () => {
  return (
    <section id="about" className="py-10 sm:py-16 lg:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 min-w-0 text-center lg:text-left space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">Why VYORA AI</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111827] tracking-tight">
            Designed to Make Your Work Smarter
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
            Built with clarity at every step so you can focus on solving problems, writing better, and exploring ideas faster.
          </p>
        </div>

        <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SurfaceCard
                key={item.title}
                className={`min-w-0 p-4 sm:p-5 bg-white/95 border border-slate-200/80 hover:border-brand-300 transition-all ${
                  idx === HIGHLIGHTS.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-50 text-[#2563EB] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#111827] capitalize">{item.title}</h3>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SurfaceCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
