import React from 'react';
import { BackgroundOrbs } from '../components/BackgroundOrbs';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { LandingHero } from '../components/landing/LandingHero';
import { LandingFeatures } from '../components/landing/LandingFeatures';
import { WorkspacePreviewSection } from '../components/landing/WorkspacePreviewSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { WhyVyoraSection } from '../components/landing/WhyVyoraSection';
import { FinalCtaSection } from '../components/landing/FinalCtaSection';
import { LandingFooter } from '../components/landing/LandingFooter';

export const Landing: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 overflow-x-hidden selection:bg-[#2563EB]/20 selection:text-[#111827]">
      {/* White & soft light-blue ambient glow matching VYORA AI identity */}
      <BackgroundOrbs variant="workspace" />

      {/* Sticky Navigation Bar */}
      <LandingNavbar />

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        <LandingHero />
        <LandingFeatures />
        <WorkspacePreviewSection />
        <HowItWorksSection />
        <WhyVyoraSection />
        <FinalCtaSection />
      </main>

      {/* Footer */}
      <LandingFooter />
    </div>
  );
};
