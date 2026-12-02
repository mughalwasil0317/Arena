import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_ROUTES, SECTION_IDS } from '@/constants';
import { cn } from '@/utils/cn';
import { sanitizeText } from '@/utils/security';
import type { OfferItem } from '../types';

interface OfferCardProps {
  offer: OfferItem;
}

const toneClasses = {
  neon: 'text-arena-neon',
  purple: 'text-purple-300',
  muted: 'text-fuchsia-300/90',
} as const;

const borderClasses = {
  neon: 'border-arena-neon/55 hover:border-arena-neon/80',
  purple: 'border-purple-400/35 hover:border-purple-300/60',
  muted: 'border-white/15 hover:border-arena-neon/35',
} as const;

export function OfferCard({ offer }: OfferCardProps) {
  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-xl border bg-[#100a08] transition',
        borderClasses[offer.tone],
      )}
    >
      <div className="arena-media-frame relative aspect-[16/11] overflow-hidden bg-arena-panel sm:aspect-[16/10]">
        <img
          src={offer.imageSrc}
          alt={`${sanitizeText(offer.label)} offer`}
          loading="lazy"
          decoding="async"
          className="arena-media-theme absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100a08] via-transparent to-black/25" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-4 pb-4 pt-3">
        <p
          className={cn(
            'font-display text-[11px] font-semibold uppercase tracking-[0.16em]',
            toneClasses[offer.tone],
          )}
        >
          {sanitizeText(offer.label)}
        </p>
        <h3 className="font-display text-lg font-bold uppercase tracking-[0.05em] text-white md:text-xl">
          {sanitizeText(offer.title)}
        </h3>
        <p className="text-sm text-white/55">{sanitizeText(offer.description)}</p>
        <Link
          to={`${APP_ROUTES.home}#${SECTION_IDS.booking}`}
          className="mt-auto inline-flex items-center gap-2 pt-3 font-body text-sm font-semibold uppercase tracking-[0.14em] text-arena-neon transition hover:text-arena-brand-peach"
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
