import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { VyoraLogo } from '../common/VyoraLogo';
import { ROUTES } from '../../constants/routes';

const NAV_LINKS = [
  { label: 'Home', targetId: 'hero' },
  { label: 'Features', targetId: 'features' },
  { label: 'How It Works', targetId: 'how-it-works' },
  { label: 'About', targetId: 'about' },
] as const;

export const LandingNavbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScrollTo = (targetId: string) => {
    setMobileMenuOpen(false);
    if (targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-xl border-b border-slate-200/75 shadow-[0_2px_16px_-6px_rgba(37,99,235,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: VYORA AI Logo */}
        <Link
          to={ROUTES.HOME}
          onClick={() => handleScrollTo('hero')}
          className="focus:outline-none shrink-0"
          aria-label="VYORA AI Home"
        >
          <VyoraLogo size="md" />
        </Link>

        {/* Center: Smooth Section Links */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-2" aria-label="Landing navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.targetId}
              type="button"
              onClick={() => handleScrollTo(item.targetId)}
              className="whitespace-nowrap px-2.5 lg:px-3.5 py-2 rounded-xl text-xs lg:text-sm font-medium text-slate-600 hover:text-[#2563EB] hover:bg-brand-50/70 transition-all"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Sign In + Get Started */}
        <div className="hidden md:flex items-center gap-2 lg:gap-2.5 shrink-0">
          <Link
            to={ROUTES.LOGIN}
            className="whitespace-nowrap px-3 lg:px-4 py-2 rounded-xl text-xs lg:text-sm font-semibold text-slate-700 hover:text-[#2563EB] hover:bg-slate-100/80 transition-colors"
          >
            Sign In
          </Link>
          <Link
            to={ROUTES.SIGNUP}
            className="whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] text-white text-xs lg:text-sm font-semibold shadow-brand-button hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <span>Get Started</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl px-4 py-4 space-y-2.5 shadow-lg">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => handleScrollTo(item.targetId)}
                className="w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-[#2563EB] hover:bg-brand-50 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
            <Link
              to={ROUTES.LOGIN}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to={ROUTES.SIGNUP}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white text-sm font-semibold shadow-brand-button transition-all"
            >
              <span>Get Started</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
