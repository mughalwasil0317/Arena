import { Gamepad2, Monitor } from 'lucide-react';
import { SteeringIcon } from '@/components/icons/ArenaIcons';
import { sanitizeText } from '@/utils/security';
import type { RateItem } from '../types';

const ICONS = {
  monitor: Monitor,
  gamepad: Gamepad2,
  steering: SteeringIcon,
} as const;

interface RateRowProps {
  item: RateItem;
}

export function RateRow({ item }: RateRowProps) {
  const Icon = ICONS[item.icon];

  return (
    <div className="flex flex-col gap-2 border-b border-white/10 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <Icon className="h-5 w-5 shrink-0 text-arena-neon" aria-hidden strokeWidth={1.6} />
        <span className="font-body text-sm font-semibold uppercase tracking-[0.08em] text-white sm:truncate sm:text-base">
          {sanitizeText(item.title)}
        </span>
      </div>
      <span className="pl-8 font-display text-sm font-semibold text-white sm:shrink-0 sm:whitespace-nowrap sm:pl-0 md:text-base">
        {sanitizeText(item.price)}
      </span>
    </div>
  );
}
