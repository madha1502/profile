import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING_MAP = {
  none: '',
  sm: 'p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-7 sm:p-9',
};

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  interactive = false,
  padding = 'md',
  className = '',
  ...rest
}) => {
  return (
    <div
      className={`glass-card rounded-2xl ${
        interactive ? 'glass-card-interactive' : ''
      } ${PADDING_MAP[padding]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
