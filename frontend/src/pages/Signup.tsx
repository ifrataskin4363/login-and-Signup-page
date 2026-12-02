import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { WelcomePanel } from '../components/WelcomePanel';
import { AuthCard } from '../components/AuthCard';
import { FormInput } from '../components/FormInput';
import { PasswordInput } from '../components/PasswordInput';
import { PasswordStrength } from '../components/PasswordStrength';
import { Button } from '../components/Button';
import { TermsModal } from '../components/TermsModal';
import { VyoraLogo } from '../components/common/VyoraLogo';
import { ROUTES } from '../constants/routes';
import { Mail, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Signup: React.FC = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
    general?: string;
  }>({});

  const [isLoading, setIsLoading] = useState(false);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    requiresVerification?: boolean;
  } | null>(null);

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = 'Full name is required.';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Please enter at least 2 characters.';
    }

    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email format.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long.';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirmation password is required.';
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!agreeTerms) {
      newErrors.terms = 'You must accept the terms and privacy conditions to proceed.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessInfo(null);
    setErrors({});

    if (!validate()) return;

    setIsLoading(true);
    const result = await signup(name, email, password);

    if (result.success) {
      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563EB', '#4F46E5', '#8B5CF6', '#60A5FA', '#1D4ED8'],
      });

      if (result.requiresVerification) {
        setSuccessInfo({
          message: 'Account created! Please verify your email address to complete registration.',
          requiresVerification: true,
        });
        setIsLoading(false);
      } else {
        setSuccessInfo({
          message: 'Account initialized successfully! Redirecting to your workspace...',
        });
        setTimeout(() => {
          navigate(ROUTES.DASHBOARD);
        }, 750);
      }
    } else {
      setErrors({ general: result.error || 'Could not complete registration. Please try again.' });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-2 sm:py-4 px-3 sm:px-6 lg:px-10">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 items-center">
        {/* Left Column: Identical VYORA AI Headline, Feature Cards & 3D AI Chip */}
        <div className="lg:col-span-7 min-w-0">
          <WelcomePanel />
        </div>

        {/* Right Column: Matching Glass Signup Card */}
        <div className="lg:col-span-5 min-w-0 flex flex-col items-center">
          <AuthCard className="p-5 sm:p-6 md:p-7">
            {/* Card Brand & Header */}
            <div className="text-center mb-3.5">
              <div className="flex justify-center mb-2">
                <VyoraLogo size="md" />
              </div>
              <h1 className="text-xl sm:text-[1.65rem] font-extrabold text-[#111827] tracking-tight">
                Create Account
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                Join VYORA AI and unlock endless possibilities.
              </p>
            </div>

            {/* Feedback Alerts */}
            {errors.general && (
              <div className="mb-3 p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
                {errors.general}
              </div>
            )}

            {successInfo && (
              <div className="mb-3 p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-[#2563EB] font-medium flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <p>{successInfo.message}</p>
                  {successInfo.requiresVerification && (
                    <Link
                      to={ROUTES.LOGIN}
                      className="inline-block mt-1.5 font-semibold underline text-[#111827] hover:text-[#2563EB]"
                    >
                      Proceed to Sign In
                    </Link>
                  )}
                </div>
              </div>
            )}

            {/* Signup Form */}
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <FormInput
                hideLabel
                label="Full Name"
                id="signup-name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                error={errors.name}
                icon={<User className="w-4 h-4 text-slate-500" />}
                className="!bg-slate-50/85 border-slate-200/90"
                required
              />

              <FormInput
                hideLabel
                label="Email Address"
                id="signup-email"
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
                id="signup-password"
                autoComplete="new-password"
                placeholder="Create a password (min. 8 characters)"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                error={errors.password}
                className="!bg-slate-50/85 border-slate-200/90"
                required
              />

              {/* Dynamic Password Strength Checklist */}
              <PasswordStrength password={password} />

              <PasswordInput
                hideLabel
                label="Confirm Password"
                id="signup-confirm-password"
                autoComplete="new-password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) {
                    setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                  }
                }}
                error={errors.confirmPassword}
                className="!bg-slate-50/85 border-slate-200/90"
                required
              />

              {/* Terms and Conditions */}
              <div className="pt-0.5">
                <label className="flex items-start gap-2 cursor-pointer text-[11px] sm:text-xs text-slate-600 select-none">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => {
                      setAgreeTerms(e.target.checked);
                      if (errors.terms) setErrors((prev) => ({ ...prev, terms: undefined }));
                    }}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB] focus:ring-offset-0 transition-colors accent-[#2563EB] shrink-0"
                  />
                  <span className="leading-snug">
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => setShowTermsModal(true)}
                      className="font-semibold text-[#2563EB] hover:text-[#7C3AED] underline"
                    >
                      Terms of Service
                    </button>{' '}
                    and Privacy Policy.
                  </span>
                </label>
                {errors.terms && (
                  <p className="text-xs text-red-600 font-medium pt-1">{errors.terms}</p>
                )}
              </div>

              {/* Blue-to-Violet Gradient Create Account Button */}
              <Button
                type="submit"
                variant="ai"
                isLoading={isLoading}
                leftIcon={<ArrowRight className="w-4 h-4" />}
                className="w-full mt-1 rounded-xl"
              >
                Create Account
              </Button>
            </form>

            {/* Subtle Divider */}
            <div className="my-3.5 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200/80" />
              <span className="text-[11px] font-medium text-slate-400">or</span>
              <div className="h-px flex-1 bg-slate-200/80" />
            </div>

            {/* Switch to Sign In */}
            <div className="text-center">
              <p className="text-xs text-slate-500">
                Already have an account?{' '}
                <Link
                  to={ROUTES.LOGIN}
                  className="font-semibold text-[#6D28D9] hover:text-[#2563EB] hover:underline transition-colors"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </AuthCard>

          {/* Terms Dialog Modal */}
          <TermsModal
            isOpen={showTermsModal}
            onClose={() => setShowTermsModal(false)}
            onAccept={() => setAgreeTerms(true)}
          />
        </div>
      </div>
    </div>
  );
};
