import { Gamepad2, Monitor } from 'lucide-react';
import { SteeringIcon } from '@/components/icons/ArenaIcons';
import { sanitizeText } from '@/utils/security';
import type { ServiceItem } from '../types';

const ICONS = {
  monitor: Monitor,
  gamepad: Gamepad2,
  steering: SteeringIcon,
} as const;

interface ServiceCardProps {
  item: ServiceItem;
}

export function ServiceCard({ item }: ServiceCardProps) {
  const Icon = ICONS[item.icon];

  return (
    <article className="w-full max-w-none space-y-2 sm:space-y-3 lg:max-w-[12rem]">
      <Icon className="h-7 w-7 text-arena-neon sm:h-8 sm:w-8" aria-hidden strokeWidth={1.6} />
      <h3 className="font-body text-base font-semibold leading-tight text-white sm:text-lg">
        {sanitizeText(item.title)}
      </h3>
      <p className="whitespace-pre-line text-xs leading-relaxed text-white/65 sm:text-sm">
        {sanitizeText(item.description)}
      </p>
    </article>
  );
}
