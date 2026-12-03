import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Sparkles,
  PenTool,
  Code2,
  BookOpen,
  History,
  Bookmark,
  User,
  Settings,
  Plus,
  LogOut,
  X,
} from 'lucide-react';
import { VyoraLogo } from '../common/VyoraLogo';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../utils/validators';

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onRequestLogout: () => void;
}

const NAV_ITEMS = [
  { label: 'Dashboard', to: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'AI Assistant', to: ROUTES.CHAT, icon: Sparkles },
  { label: 'Writing Studio', to: ROUTES.WRITING_STUDIO, icon: PenTool },
  { label: 'Coding Assistant', to: ROUTES.CODING_ASSISTANT, icon: Code2 },
  { label: 'Learning Space', to: ROUTES.LEARNING_SPACE, icon: BookOpen },
  { label: 'Chat History', to: ROUTES.HISTORY, icon: History },
  { label: 'Saved Responses', to: ROUTES.SAVED_RESPONSES, icon: Bookmark },
  { label: 'Profile', to: ROUTES.PROFILE, icon: User },
  { label: 'Settings', to: ROUTES.SETTINGS, icon: Settings },
] as const;

export const Sidebar: React.FC<SidebarProps> = ({
  isMobileOpen,
  onCloseMobile,
  onRequestLogout,
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleNewChat = () => {
    onCloseMobile();
    navigate(ROUTES.CHAT, { state: { isNewChat: true } });
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white/95 backdrop-blur-xl border-r border-slate-200/80">
      {/* Top Brand + Mobile Close */}
      <div className="px-4 py-4 border-b border-slate-100 flex items-center justify-between gap-2">
        <NavLink
          to={ROUTES.DASHBOARD}
          onClick={onCloseMobile}
          className="focus:outline-none"
        >
          <VyoraLogo size="sm" />
        </NavLink>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary CTA: New Chat */}
      <div className="p-4">
        <button
          type="button"
          onClick={handleNewChat}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 via-blue-600 to-brand-700 text-white text-xs sm:text-sm font-semibold shadow-brand-button hover:shadow-lg hover:from-brand-500 hover:to-brand-600 transition-all active:scale-[0.99]"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto custom-scroll" aria-label="Main navigation">
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'bg-gradient-to-r from-brand-50 via-blue-50/90 to-violet-50/70 text-brand-700 border border-brand-200/80 shadow-2xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-5 rounded-full bg-gradient-to-b from-brand-600 to-violet-600"
                    />
                  )}
                  <Icon
                    className={cn(
                      'w-4 h-4 shrink-0 transition-colors',
                      isActive ? 'text-brand-600' : 'text-slate-400 group-hover:text-brand-600'
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile + Logout Footer */}
      <div className="p-3 border-t border-slate-100 space-y-2 bg-slate-50/60">
        <NavLink
          to={ROUTES.PROFILE}
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200/80 transition-all"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-700 to-sky-500 p-[1.5px] shrink-0">
            <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center text-xs font-bold text-brand-700">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'V'}
            </div>
          </div>
          <div className="min-w-0 flex-1 text-left">
            <p className="text-xs font-semibold text-slate-900 truncate">
              {user?.name || 'Workspace User'}
            </p>
            {user?.email ? (
              <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
            ) : null}
          </div>
        </NavLink>

        <button
          type="button"
          onClick={onRequestLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50/50 transition-all"
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen z-20">
        {sidebarContent}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
