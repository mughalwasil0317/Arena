import { CalendarDays, Trophy, Users } from 'lucide-react';
import { sanitizeText } from '@/utils/security';
import type { CommunityCard as CommunityCardType } from '../types';

const ICONS = {
  trophy: Trophy,
  users: Users,
  calendar: CalendarDays,
} as const;

interface CommunityCardProps {
  item: CommunityCardType;
}

export function CommunityCard({ item }: CommunityCardProps) {
  const Icon = ICONS[item.icon];

  return (
    <article className="rounded-2xl border border-white/12 bg-black/55 px-4 py-4 text-center backdrop-blur-[2px] md:px-5 md:py-4">
      <Icon className="mx-auto h-7 w-7 text-arena-neon" aria-hidden strokeWidth={1.5} />
      <h3 className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.1em] text-white">
        {sanitizeText(item.title)}
      </h3>
      <p className="mt-1.5 text-sm text-white/65">{sanitizeText(item.description)}</p>
    </article>
  );
}
