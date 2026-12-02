import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings as SettingsIcon, ShieldCheck, Palette, LogOut } from 'lucide-react';
import { SurfaceCard } from '../components/ui/SurfaceCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/Button';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/routes';

export const Settings: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="space-y-1">
        <Badge variant="brand" icon={<SettingsIcon className="w-3.5 h-3.5 text-brand-600" />}>
          WORKSPACE SETTINGS
        </Badge>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Settings &amp; Preferences
        </h1>
      </div>

      <SurfaceCard elevated className="p-5 sm:p-7 space-y-5">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="w-9 h-9 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
            <Palette className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Appearance &amp; Theme</h2>
            <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
              Vyora AI currently uses the signature white &amp; royal-blue theme. Persistent theme and notification preferences will connect to PostgreSQL in <strong>Milestone 10</strong>.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Security &amp; Session</h2>
            <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
              Backend password updates and session management will be connected through FastAPI in Milestones 06 and 10.
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            End your active session and return to the Sign In page.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={handleSignOut}
            leftIcon={<LogOut className="w-4 h-4" />}
          >
            Sign Out
          </Button>
        </div>
      </SurfaceCard>
    </div>
  );
};
