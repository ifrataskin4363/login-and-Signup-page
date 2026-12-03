import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, MessageSquarePlus, Sparkles } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'CREATE YOUR ACCOUNT',
    description: 'Join VYORA AI and access your personal AI workspace.',
    icon: UserPlus,
  },
  {
    step: '02',
    title: 'START A CONVERSATION',
    description: 'Ask questions, share ideas and explore different AI capabilities.',
    icon: MessageSquarePlus,
  },
  {
    step: '03',
    title: 'DISCOVER POSSIBILITIES',
    description: 'Get intelligent responses and make your ideas happen.',
    icon: Sparkles,
  },
] as const;

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-12 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#111827] leading-[1.14] tracking-tight">
            Three Simple Steps.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#8B5CF6]">
              Endless Possibilities.
            </span>
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Desktop Connected Gradient Line */}
          <div
            className="hidden md:block absolute top-[46%] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-brand-200 via-[#4F46E5]/40 to-brand-200 -z-0"
            aria-hidden="true"
          />

          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="relative z-10 min-w-0 p-6 sm:p-7 rounded-2xl glass-panel bg-white/95 border border-slate-200/80 shadow-brand-subtle hover:border-brand-300 hover:shadow-brand-card transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#8B5CF6] text-white flex items-center justify-center shadow-brand-subtle">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-[#2563EB] to-[#8B5CF6]/60">
                      {item.step}
                    </span>
                  </div>

                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB] mb-1">
                    STEP {item.step}
                  </p>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
