import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, X } from 'lucide-react';
import { VyoraLogo } from '../common/VyoraLogo';
import { TermsModal } from '../TermsModal';
import { ROUTES } from '../../constants/routes';

const CURRENT_YEAR = new Date().getFullYear();

export const LandingFooter: React.FC = () => {
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  const handleScrollTo = (targetId: string) => {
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
    <footer className="relative z-10 w-full border-t border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link
          to={ROUTES.HOME}
          onClick={() => handleScrollTo('hero')}
          className="focus:outline-none"
          aria-label="VYORA AI Home"
        >
          <VyoraLogo size="sm" />
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-600" aria-label="Footer navigation">
          <button
            type="button"
            onClick={() => handleScrollTo('hero')}
            className="hover:text-[#2563EB] transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('features')}
            className="hover:text-[#2563EB] transition-colors"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleScrollTo('about')}
            className="hover:text-[#2563EB] transition-colors"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => setShowContactModal(true)}
            className="hover:text-[#2563EB] transition-colors"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => setShowPrivacyModal(true)}
            className="hover:text-[#2563EB] transition-colors"
          >
            Privacy Policy
          </button>
        </nav>

        <p className="text-xs text-slate-500 text-center md:text-right">
          © {CURRENT_YEAR} VYORA AI. All rights reserved.
        </p>
      </div>

      {/* Privacy Policy Dialog */}
      <TermsModal isOpen={showPrivacyModal} onClose={() => setShowPrivacyModal(false)} />

      {/* Contact Dialog */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-50 text-[#2563EB] flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#111827]">Contact VYORA AI</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowContactModal(false)}
                aria-label="Close contact dialog"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Questions or feedback about VYORA AI? Reach out anytime at{' '}
              <a
                href="mailto:support@vyora.ai"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                support@vyora.ai
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setShowContactModal(false)}
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
