import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Shield } from 'lucide-react';
import { ROUTES } from '../constants/routes';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center shadow-brand-subtle animate-pulse">
            <Shield className="w-8 h-8 text-brand-600" />
          </div>
          <div className="absolute inset-0 rounded-2xl border-2 border-brand-400 animate-ping opacity-25" />
        </div>
        <p className="mt-4 text-xs tracking-widest uppercase text-slate-600 font-semibold">
          Preparing your workspace...
        </p>
      </div>
    );
  }

  if (!user) {
    // Redirect unauthenticated visitors to login
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
