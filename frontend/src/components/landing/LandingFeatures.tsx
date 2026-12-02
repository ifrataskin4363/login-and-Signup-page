import React from 'react';
import { MessageSquare, PenTool, Code2, BookOpen } from 'lucide-react';
import { SurfaceCard } from '../ui/SurfaceCard';

const FEATURES = [
  {
    title: 'Smart Conversations',
    description: 'Get intelligent answers to your questions.',
    icon: MessageSquare,
  },
  {
    title: 'Creative Writing',
    description: 'Turn your ideas into meaningful content.',
    icon: PenTool,
  },
  {
    title: 'Coding Assistance',
    description: 'Understand, write and improve code.',
    icon: Code2,
  },
  {
    title: 'Learning Support',
    description: 'Explore new topics and learn smarter.',
    icon: BookOpen,
  },
] as const;

export const LandingFeatures: React.FC = () => {
  return (
    <section id="features" className="py-10 sm:py-16 lg:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">Features</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#111827] tracking-tight">
            Everything You Need in One AI Workspace
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <SurfaceCard
                key={feature.title}
                className="min-w-0 p-5 sm:p-6 bg-white/95 border border-slate-200/80 hover:border-brand-300 hover:shadow-brand-card hover:-translate-y-1 transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-[#2563EB] flex items-center justify-center mb-4 shadow-2xs">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#111827]">{feature.title}</h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </SurfaceCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
