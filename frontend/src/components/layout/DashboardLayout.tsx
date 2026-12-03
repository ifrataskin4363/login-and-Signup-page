import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Plus, LogOut, Sparkles } from 'lucide-react';
import { Sidebar } from '../navigation/Sidebar';
import { VyoraLogo } from '../common/VyoraLogo';
import { BackgroundOrbs } from '../BackgroundOrbs';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../constants/routes';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleConfirmLogout = async () => {
    setShowLogoutModal(false);
    setIsMobileOpen(false);
    await logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <div className="relative min-h-screen flex overflow-x-hidden bg-[#F8FAFC] text-slate-900 selection:bg-brand-500/20 selection:text-brand-900">
      <BackgroundOrbs />

      {/* Sidebar (Desktop Sticky + Mobile Drawer) */}
      <Sidebar
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        onRequestLogout={() => setShowLogoutModal(true)}
      />

      {/* Right Workspace Column */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Mobile / Tablet Header */}
        <header className="lg:hidden sticky top-0 z-30 px-3 sm:px-6 py-2.5 bg-white/85 backdrop-blur-md border-b border-slate-200/70 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
            <VyoraLogo size="sm" />
          </div>

          <button
            type="button"
            onClick={() => navigate(ROUTES.CHAT, { state: { isNewChat: true } })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-2xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Chat</span>
          </button>
        </header>

        {/* Desktop Subtle Top Workspace Strip */}
        <div className="hidden lg:flex items-center justify-between px-8 py-3 border-b border-slate-200/60 bg-white/60 backdrop-blur-sm">
          <div className="inline-flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>VYORA AI Workspace</span>
          </div>
          {user && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200/80 bg-white text-[11px] font-medium text-slate-600 shadow-2xs max-w-[260px]">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
              <span className="truncate">{user.name || user.email}</span>
            </div>
          )}
        </div>

        {/* Scrollable Workspace Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-7">
          {children}
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-5 sm:p-6 max-w-sm w-full shadow-2xl border border-slate-200 text-center space-y-4">
            <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
              <LogOut className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Sign Out of Vyora AI?</h3>
              <p className="text-xs text-slate-500 mt-1">
                Your session will be cleared. You can sign back in anytime.
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="w-1/2 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmLogout}
                className="w-1/2 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-colors shadow-2xs"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
