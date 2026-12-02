import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Shield, LogOut, LayoutDashboard } from 'lucide-react';
import { AUTH_PUBLIC_ROUTES, ROUTES } from '../constants/routes';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.LOGIN);
  };

  // Only show authenticated profile & logout when actively inside authenticated routes (e.g. Dashboard)
  const isAuthPage = AUTH_PUBLIC_ROUTES.includes(location.pathname);

  return (
    <header className="relative z-30 w-full px-3 sm:px-6 py-2 sm:py-2.5 transition-all border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <Link
          to={!isAuthPage && user ? '/dashboard' : '/login'}
          className="group flex items-center gap-2 sm:gap-2.5 focus:outline-none shrink-0"
          aria-label="Vyora Identity"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-sky-500 p-0.5 shadow-brand-subtle group-hover:shadow-brand-button transition-all duration-300">
            <div className="w-full h-full bg-white rounded-[9px] flex items-center justify-center text-brand-600 group-hover:scale-105 transition-transform">
              <Shield className="w-4 h-4 text-brand-600" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base sm:text-lg tracking-tight text-slate-900 leading-none">
              Vyora
            </span>
            <span className="hidden xs:inline-block text-[9px] tracking-wider uppercase font-semibold text-brand-600 mt-0.5">
              Identity Platform
            </span>
          </div>
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Subtle live platform status indicator */}
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-slate-200/90 bg-white text-slate-600 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span>Systems Operational</span>
          </div>

          {!isAuthPage && user ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link
                to="/dashboard"
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-brand-50 text-brand-700 hover:bg-brand-100 transition-colors"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Dashboard
              </Link>
              <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-xl bg-gradient-to-tr from-brand-600 to-sky-400 p-[1.5px] shadow-2xs shrink-0">
                <div className="w-full h-full rounded-[9px] sm:rounded-[10px] bg-white flex items-center justify-center font-bold text-xs text-brand-700">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-medium">
              <Link
                to="/login"
                className="px-2.5 sm:px-3 py-1 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-2.5 sm:px-3 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-semibold shadow-2xs hover:shadow transition-all"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
