import React from 'react';
import { motion } from 'framer-motion';
import { Layers, MessageSquare, Sparkles, Compass } from 'lucide-react';

const BENEFITS = [
  {
    number: '01',
    title: 'ONE CONNECTED WORKSPACE',
    description: 'Keep your AI interactions organized.',
    icon: Layers,
    accent: 'from-[#2563EB] to-sky-500',
  },
  {
    number: '02',
    title: 'SMARTER CONVERSATIONS',
    description: 'Get helpful AI assistance for your questions.',
    icon: MessageSquare,
    accent: 'from-[#3B82F6] to-[#4F46E5]',
  },
  {
    number: '03',
    title: 'DESIGNED FOR CREATIVITY',
    description: 'Explore ideas and create meaningful content.',
    icon: Sparkles,
    accent: 'from-[#4F46E5] to-[#8B5CF6]',
  },
  {
    number: '04',
    title: 'SIMPLE AND INTUITIVE',
    description: 'Enjoy a clean and easy-to-use experience.',
    icon: Compass,
    accent: 'from-[#2563EB] to-[#8B5CF6]',
  },
] as const;

export const WhyVyoraSection: React.FC = () => {
  return (
    <section id="about" className="py-12 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Bold Headline & Supporting Copy */}
        <div className="lg:col-span-5 min-w-0 text-center lg:text-left space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
            Why Choose VYORA AI
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#111827] leading-[1.12] tracking-tight">
            Not Just Another Chatbot.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#8B5CF6]">
              Your Intelligent Workspace.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
            VYORA AI brings your ideas, conversations and productivity together in one place.
          </p>
        </div>

        {/* Right: Two-Column Benefit Cards */}
        <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="min-w-0 p-5 sm:p-6 rounded-2xl glass-panel bg-white/95 border border-slate-200/80 shadow-brand-subtle hover:border-brand-300 hover:shadow-brand-card transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${item.accent} text-white flex items-center justify-center shadow-2xs`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold tracking-widest text-slate-300">
                    {item.number}
                  </span>
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold tracking-wide text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
