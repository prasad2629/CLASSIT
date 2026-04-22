import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
}

export const GlassCard = ({ children, className, hoverable = false, ...props }: GlassCardProps) => {
  return (
    <div
      className={cn(
        "glass-card p-6 rounded-2xl transition-all duration-300 ease-in-out",
        hoverable && "hover:translate-y-[-4px] hover:shadow-2xl hover:bg-opacity-80 cursor-default",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
