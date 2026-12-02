import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { sanitizeText } from '@/utils/security';

export interface SectionHeaderProps {
  number: string;
  title: string;
  description?: string;
  className?: string;
  action?: ReactNode;
}

export function SectionHeader({
  number,
  title,
  description,
  className,
  action,
}: SectionHeaderProps) {
  const safeNumber = sanitizeText(number);
  const safeTitle = sanitizeText(title);
  const safeDescription = description ? sanitizeText(description) : undefined;

  return (
    <div className={cn('mb-6 flex flex-col gap-2 md:mb-8', className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-arena-neon">
            {safeNumber}
          </p>
          <h2 className="mt-1 font-display text-[1.6rem] font-bold uppercase leading-tight tracking-[0.05em] text-white sm:text-2xl sm:tracking-[0.08em] md:text-4xl">
            {safeTitle}
          </h2>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {safeDescription ? (
        <p className="max-w-2xl text-sm text-white/75 sm:text-base md:text-lg">{safeDescription}</p>
      ) : null}
    </div>
  );
}
