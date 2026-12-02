import React from 'react';
import { cn } from '../../utils/validators';

interface SurfaceCardProps {
  children: React.ReactNode;
  elevated?: boolean;
  className?: string;
}

export const SurfaceCard: React.FC<SurfaceCardProps> = ({
  children,
  elevated = false,
  className,
}) => {
  return (
    <div
      className={cn(
        'rounded-2xl glass-panel transition-all duration-200',
        elevated ? 'shadow-brand-card' : 'shadow-brand-subtle',
        className
      )}
    >
      {children}
    </div>
  );
};
