import React from 'react';
import { Shield } from 'lucide-react';
import { APP_CONFIG } from '../../constants/app';
import { cn } from '../../utils/validators';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showSubtitle?: boolean;
  subtitle?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showSubtitle = true,
  subtitle = APP_CONFIG.TAGLINE,
  className,
}) => {
  const iconBoxClasses =
    size === 'sm' ? 'w-8 h-8 rounded-xl' : 'w-8 h-8 sm:w-9 sm:h-9 rounded-xl';
  const iconClasses = size === 'sm' ? 'w-4 h-4' : 'w-4 h-4';
  const titleClasses = size === 'sm' ? 'text-base' : 'text-base sm:text-lg';

  return (
    <div className={cn('inline-flex items-center gap-2 sm:gap-2.5 shrink-0', className)}>
      <div
        className={cn(
          iconBoxClasses,
          'bg-gradient-to-tr from-brand-700 via-brand-600 to-sky-500 p-0.5 shadow-brand-subtle transition-all duration-300'
        )}
      >
        <div className="w-full h-full bg-white rounded-[9px] flex items-center justify-center text-brand-600">
          <Shield className={cn(iconClasses, 'text-brand-600')} />
        </div>
      </div>
      <div className="flex flex-col text-left">
        <span className={cn(titleClasses, 'font-bold tracking-tight text-slate-900 leading-none')}>
          {APP_CONFIG.NAME}
        </span>
        {showSubtitle && (
          <span className="hidden sm:inline-block text-[9px] tracking-wider uppercase font-semibold text-brand-600 mt-0.5">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
