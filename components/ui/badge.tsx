import { cn } from '@/lib/utils';

interface BadgeProps {
  text: string;
  className?: string;
}

export function Badge({ text, className }: BadgeProps) {
  return (
    <span className={cn('inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200', className)}>
      {text}
    </span>
  );
}
