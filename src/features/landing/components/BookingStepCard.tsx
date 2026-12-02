import { cn } from '@/utils/cn';
import { sanitizeText } from '@/utils/security';
import type { BookingStep } from '../types';

interface BookingStepCardProps {
  step: BookingStep;
  active?: boolean;
  onSelect?: (id: string) => void;
}

export function BookingStepCard({ step, active = false, onSelect }: BookingStepCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(step.id)}
      className={cn(
        'flex w-full items-center gap-3 rounded-xl border px-3.5 py-3.5 text-left transition md:px-4 md:py-4',
        active
          ? 'border-arena-neon/70 bg-arena-neon/10 neon-border'
          : 'border-white/12 bg-[#0d0d0d] hover:border-white/25',
      )}
      aria-pressed={active}
    >
      <span
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-display text-sm font-bold md:h-10 md:w-10',
          active ? 'border-arena-neon text-arena-neon' : 'border-white/25 text-white/75',
        )}
      >
        {step.step}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-sm font-semibold uppercase tracking-[0.08em] text-white">
          {sanitizeText(step.title)}
        </span>
        <span className="mt-1 block text-xs leading-snug text-white/55">
          {sanitizeText(step.subtitle)}
        </span>
      </span>
    </button>
  );
}
