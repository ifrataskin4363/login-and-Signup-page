import React from 'react';
import { UserPlus, MessageSquarePlus, Sparkles } from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';

const STEPS = [
  {
    step: '01',
    title: 'Create Your Account',
    description: 'Join VYORA AI.',
    icon: UserPlus,
  },
  {
    step: '02',
    title: 'Start a Conversation',
    description: 'Ask questions and share ideas.',
    icon: MessageSquarePlus,
  },
  {
    step: '03',
    title: 'Explore Possibilities',
    description: 'Get helpful AI responses.',
    icon: Sparkles,
  },
] as const;

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-10 sm:py-16 lg:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            How It Works
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111827] tracking-tight">
            Get Started in Three Simple Steps
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {/* Desktop Connector Line */}
          <div
            className="hidden md:block absolute top-1/2 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-brand-100 via-brand-300 to-brand-100 -z-0"
            aria-hidden="true"
          />

          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <SurfaceCard
                key={item.step}
                className="relative z-10 min-w-0 p-5 sm:p-6 bg-white/95 border border-slate-200/80 hover:border-brand-300 hover:shadow-brand-card transition-all duration-200 text-center flex flex-col items-center"
              >
                <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-brand-50 text-[#2563EB] text-[11px] font-bold tracking-wider mb-4">
                  STEP {item.step}
                </span>

                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-sky-500 text-white flex items-center justify-center mb-4 shadow-brand-subtle">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-base font-bold text-[#111827]">{item.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </SurfaceCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
