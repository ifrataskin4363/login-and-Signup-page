import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { BackgroundOrbs } from '../BackgroundOrbs';
import { VyoraLogo } from '../common/VyoraLogo';
import { ROUTES } from '../../constants/routes';

interface PublicLayoutProps {
  children: React.ReactNode;
}

/**
 * Shared responsive shell for VYORA AI's public & authentication routes,
 * matching the clean futuristic lavender/blue/white composition.
 */
export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-[#2563EB]/20 selection:text-[#111827]">
      {/* Lavender, white & electric blue curved background */}
      <BackgroundOrbs variant="auth" />

      {/* Minimal Floating Brand Header */}
      <header className="relative z-20 w-full px-4 sm:px-8 lg:px-12 pt-4 sm:pt-5 pb-1">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <Link to={ROUTES.LOGIN} className="focus:outline-none shrink-0" aria-label="VYORA AI Home">
            <VyoraLogo size="md" />
          </Link>

          <div className="hidden min-[360px]:inline-flex items-center gap-1.5 text-[11px] sm:text-sm font-medium text-[#1E3A8A]/85 shrink-0">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#2563EB] shrink-0" />
            <span className="sm:hidden">Smarter AI</span>
            <span className="hidden sm:inline">Smarter AI. Brighter You.</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-center">{children}</main>

      {/* Minimal Floating Bottom Tagline */}
      <footer className="relative z-20 w-full px-4 sm:px-8 lg:px-12 pb-3 sm:pb-4 pt-1">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px] sm:text-xs font-medium">
          <p className="inline-flex items-center gap-1.5 text-white/95 drop-shadow-[0_1px_2px_rgba(30,58,138,0.5)]">
            <span>Built for a smarter tomorrow</span>
            <span className="text-amber-300" aria-hidden="true">✦</span>
          </p>
        </div>
      </footer>
    </div>
  );
};
