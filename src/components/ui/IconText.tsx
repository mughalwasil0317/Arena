import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';
import { sanitizeText } from '@/utils/security';

export interface IconTextProps {
  icon: LucideIcon;
  text: string;
  className?: string;
}

export function IconText({ icon: Icon, text, className }: IconTextProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-2 text-sm leading-snug text-white/85 sm:items-center md:text-base',
        className,
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-arena-neon sm:mt-0" aria-hidden />
      <span className="min-w-0 break-words">{sanitizeText(text)}</span>
    </div>
  );
}
