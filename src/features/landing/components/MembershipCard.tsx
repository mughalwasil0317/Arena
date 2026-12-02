import { Crown, Star } from 'lucide-react';
import { sanitizeText } from '@/utils/security';
import type { MembershipPlan } from '../types';

interface MembershipCardProps {
  plan: MembershipPlan;
}

export function MembershipCard({ plan }: MembershipCardProps) {
  const Icon = plan.icon === 'crown' ? Crown : Star;
  const isElite = plan.icon === 'crown';

  return (
    <article className="flex h-full w-full flex-col rounded-xl border border-white/10 bg-black/55 p-5 sm:p-5">
      <Icon
        className={isElite ? 'h-5 w-5 text-arena-neon' : 'h-5 w-5 fill-amber-300 text-amber-300'}
        aria-hidden
        strokeWidth={isElite ? 1.7 : 0}
      />
      <h3 className="mt-3 font-display text-base font-semibold tracking-[0.04em] text-white md:text-lg">
        {sanitizeText(plan.name)}
      </h3>
      <p className="mt-2 font-display text-lg font-bold text-white md:text-xl">
        {sanitizeText(plan.price)}
      </p>
      <ul className="mt-4 space-y-2.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-white/75">
            <span className="font-display text-arena-neon" aria-hidden>
              +
            </span>
            <span>{sanitizeText(feature)}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
