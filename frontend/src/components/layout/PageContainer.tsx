import React from 'react';
import { cn } from '../../utils/validators';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({ children, className }) => {
  return (
    <div className={cn('w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  );
};
