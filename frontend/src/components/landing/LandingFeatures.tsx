import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Code2, BookOpen } from 'lucide-react';

const FEATURES = [
  {
    number: '01',
    title: 'SMART CONVERSATIONS',
    description:
      'Get intelligent answers and explore ideas through natural AI conversations.',
    icon: MessageSquare,
    accentClass: 'bg-brand-50 text-[#2563EB]',
  },
  {
    number: '02',
    title: 'CREATIVE WRITING',
    description:
      'Create content, improve writing and turn your ideas into meaningful words.',
    icon: PenTool,
    accentClass: 'bg-indigo-50 text-[#4F46E5]',
  },
  {
    number: '03',
    title: 'CODING ASSISTANCE',
    description:
      'Understand programming concepts, generate code and improve your development skills.',
    icon: Code2,
    accentClass: 'bg-sky-50 text-[#2563EB]',
  },
  {
    number: '04',
    title: 'LEARNING SUPPORT',
    description:
      'Explore new topics, understand complex ideas and learn in a smarter way.',
    icon: BookOpen,
    accentClass: 'bg-violet-50 text-[#8B5CF6]',
  },
] as const;

export const LandingFeatures: React.FC = () => {
  return (
    <section id="features" className="py-12 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
            Features
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#111827] leading-[1.14] tracking-tight">
            Everything You Need.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#8B5CF6]">
              One Intelligent Workspace.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Focused capabilities designed to help you ask questions, draft clear content, write clean code, and learn faster.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="min-w-0 h-full flex flex-col justify-between p-6 rounded-2xl glass-panel bg-white/95 border border-slate-200/80 shadow-brand-subtle hover:border-brand-300 hover:shadow-brand-card transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl ${feature.accentClass} flex items-center justify-center shadow-2xs`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-extrabold tracking-widest text-slate-300">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-extrabold tracking-wide text-[#111827]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {feature.description}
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
