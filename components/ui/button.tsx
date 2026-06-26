'use client';
"use client";

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ElementType } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type BaseProps = {
  variant?: ButtonVariant;
  className?: string;
  as?: ElementType;
};

export type ButtonProps = BaseProps &
  (ButtonHTMLAttributes<HTMLButtonElement> | AnchorHTMLAttributes<HTMLAnchorElement>);

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-glow hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(56,189,248,0.18)]',
  secondary: 'border border-white/10 bg-white/5 text-slate-100 hover:border-cyan-300 hover:text-cyan-300',
  ghost: 'bg-transparent text-slate-100 hover:text-cyan-300'
};

export function Button({ variant = 'primary', className, children, as: Component = 'button', ...props }: ButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.18 }}>
      <Component
        className={cn(
          'inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60',
          variantClasses[variant],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
}
