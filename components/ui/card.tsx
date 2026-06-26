import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface CardProps {
  className?: string;
  children: ReactNode;
}

export function Card({ className, children }: CardProps) {
  return (
    <div className={cn('glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(56,189,248,0.16)]', className)}>
      {children}
    </div>
  );
}
