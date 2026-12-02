import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { WelcomePanel } from '../components/WelcomePanel';
import { AuthCard } from '../components/AuthCard';
import { FormInput } from '../components/FormInput';
import { PasswordInput } from '../components/PasswordInput';
import { Button } from '../components/Button';
import { VyoraLogo } from '../components/common/VyoraLogo';
import { ROUTES } from '../constants/routes';
import { Mail, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Login: React.FC = () => {
  const { login, isDemoMode, fillDemoCredentials } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Handle demo autofill cleanly without disturbing reference card header
  const handleFillDemo = () => {
    const credentials = fillDemoCredentials();
    setEmail(credentials.email);
    setPassword(credentials.password);
    setErrors({});
  };

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please provide a valid email format (e.g. name@domain.com).';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrors({});

    if (!validate()) return;

    setIsLoading(true);
    const result = await login(email, password, rememberMe);

    if (result.success) {
      setSuccessMessage('Welcome back! Authenticating session...');
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#2563EB', '#4F46E5', '#8B5CF6', '#60A5FA', '#1D4ED8'],
      });

      const redirectPath =
        (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ||
        ROUTES.DASHBOARD;
      setTimeout(() => {
        navigate(redirectPath, { replace: true });
      }, 600);
    } else {
      setErrors({ general: result.error || 'Authentication failed. Please verify credentials.' });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-2 sm:py-4 px-3 sm:px-6 lg:px-10">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-center">
        {/* Left Column: VYORA AI Headline, 4 Feature Cards & Glowing 3D AI Chip */}
        <div className="lg:col-span-7 min-w-0">
          <WelcomePanel />
        </div>

        {/* Right Column: Large Rounded White Glass Authentication Card */}
        <div className="lg:col-span-5 min-w-0 flex flex-col items-center">
          <AuthCard>
            {/* Card Brand & Header */}
            <div className="text-center mb-5">
              <div className="flex justify-center mb-3">
                <VyoraLogo size="md" />
              </div>
              <h2 className="text-2xl sm:text-[1.7rem] font-extrabold text-[#111827] tracking-tight">
                Welcome Back
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Sign in to continue your AI journey.
              </p>
            </div>

            {/* Error / Success Banners */}
            {errors.general && (
              <div className="mb-3.5 p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
                {errors.general}
              </div>
            )}

            {successMessage && (
              <div className="mb-3.5 p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-[#2563EB] font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <FormInput
                hideLabel
                label="Email Address"
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                error={errors.email}
                icon={<Mail className="w-4 h-4 text-slate-500" />}
                className="!bg-slate-50/85 border-slate-200/90"
                required
              />

              <PasswordInput
                hideLabel
                label="Password"
                id="login-password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                error={errors.password}
                className="!bg-slate-50/85 border-slate-200/90"
                required
              />

              {/* Remember Me & Forgot Password Row */}
              <div className="flex items-center justify-between pt-0.5 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none group">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB] focus:ring-offset-0 transition-colors accent-[#2563EB] shrink-0"
                  />
                  <span className="group-hover:text-[#111827] font-medium">Remember Me</span>
                </label>

                <Link
                  to={ROUTES.FORGOT_PASSWORD}
                  className="text-[#2563EB] hover:text-[#7C3AED] font-semibold hover:underline transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Blue-to-Violet Gradient Sign In Button */}
              <Button
                type="submit"
                variant="ai"
                isLoading={isLoading}
                leftIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full mt-1 rounded-xl"
              >
                Sign In
              </Button>
            </form>

            {/* Subtle Divider */}
            <div className="my-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200/80" />
              <span className="text-[11px] font-medium text-slate-400">or</span>
              <div className="h-px flex-1 bg-slate-200/80" />
            </div>

            {/* Create Account Footer */}
            <div className="text-center space-y-2.5">
              <p className="text-xs text-slate-500">
                Don&apos;t have an account?{' '}
                <Link
                  to={ROUTES.SIGNUP}
                  className="font-semibold text-[#6D28D9] hover:text-[#2563EB] hover:underline transition-colors"
                >
                  Create Account
                </Link>
              </p>

              {/* Preserved Demo Mode Quick Autofill */}
              {isDemoMode && (
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF0FF]/90 hover:bg-[#E0E7FF] border border-[#C7D2FE] text-[11px] font-medium text-[#4F46E5] transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-[#2563EB]" />
                  <span>Demo Autofill (alex@vyora.io)</span>
                </button>
              )}
            </div>
          </AuthCard>
        </div>
      </div>
    </div>
  );
};
