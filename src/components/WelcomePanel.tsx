import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Lock, KeyRound, CheckCircle2 } from 'lucide-react';

export const WelcomePanel: React.FC = () => {
  return (
    <div className="relative flex flex-col justify-center p-2 sm:p-4 lg:p-4 xl:p-6 h-full overflow-hidden">
      {/* Top Header Badge & Titles */}
      <div className="relative z-10 text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur border border-brand-200 text-brand-700 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase mb-2 sm:mb-3 shadow-2xs"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-brand-600 shrink-0" />
          <span>ENTERPRISE CLOUD ACCESS</span>
        </motion.div>

        {/* Heading: perfectly balanced for front-view visibility on all screens */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.75rem] text-slate-900 leading-[1.14] font-bold tracking-tight"
        >
          Secure access for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-blue-600 to-sky-600">
            modern teams.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-2 text-slate-600 text-xs sm:text-sm lg:text-[15px] leading-relaxed max-w-md mx-auto lg:mx-0 font-normal"
        >
          Enterprise-grade identity, single sign-on, and real-time session controls built for high speed and scale.
        </motion.p>

        {/* Compact trust pills for mobile / tablets (< lg) */}
        <div className="lg:hidden flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-500 font-medium mt-2.5 mb-1">
          <span className="inline-flex items-center gap-1 bg-white/80 border border-slate-200/80 px-2.5 py-0.5 rounded-full shadow-2xs">
            <CheckCircle2 className="w-3 h-3 text-brand-600" />
            SOC2 Type II
          </span>
          <span className="inline-flex items-center gap-1 bg-white/80 border border-slate-200/80 px-2.5 py-0.5 rounded-full shadow-2xs">
            <CheckCircle2 className="w-3 h-3 text-brand-600" />
            GDPR Ready
          </span>
          <span className="inline-flex items-center gap-1 bg-white/80 border border-slate-200/80 px-2.5 py-0.5 rounded-full shadow-2xs">
            <CheckCircle2 className="w-3 h-3 text-brand-600" />
            99.99% SLA
          </span>
        </div>
      </div>

      {/* Feature Highlights Grid — Compact front-view card for Desktop */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="hidden lg:block relative my-3 xl:my-4 p-3.5 xl:p-4 rounded-xl bg-white/85 backdrop-blur-sm border border-slate-200/90 shadow-2xs space-y-2.5"
      >
        <div className="flex items-start gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600 shrink-0 group-hover:scale-105 transition-transform">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-xs sm:text-sm text-slate-900">Zero-Trust Architecture</h2>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
              End-to-end token validation, cryptographic session handling, and instant revocations.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600 shrink-0 group-hover:scale-105 transition-transform">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-xs sm:text-sm text-slate-900">Lightning Fast Performance</h2>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
              Optimized for global edge networks, ensuring sub-50ms token verification worldwide.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 group-hover:scale-105 transition-transform">
            <KeyRound className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-xs sm:text-sm text-slate-900">Enterprise Cloud Integration</h2>
            <p className="text-[11px] sm:text-xs text-slate-500 leading-snug">
              Native single sign-on, automated directory synchronization, and granular RBAC policies.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bottom Compliance & Security Bar (Desktop) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="hidden lg:flex relative z-10 pt-1 flex-wrap items-center gap-3.5 text-xs text-slate-500 font-medium"
      >
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
          SOC2 Type II
        </span>
        <span className="text-slate-300">•</span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
          GDPR Ready
        </span>
        <span className="text-slate-300">•</span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
          99.99% SLA
        </span>
      </motion.div>
    </div>
  );
};
