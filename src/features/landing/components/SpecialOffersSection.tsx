import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { Container } from '@/components/layout/Container';
import { SectionEdgeGlow, SectionHeader } from '@/components/ui';
import { APP_ROUTES, SECTION_IDS } from '@/constants';
import { OfferCard } from './OfferCard';

export function SpecialOffersSection() {
  const offers = useAppSelector((state) =>
    state.offers.items.filter((offer) => offer.featured).slice(0, 4),
  );

  return (
    <section
      id={SECTION_IDS.offers}
      className="relative overflow-hidden border-b border-white/5 bg-black py-10 sm:py-14 md:py-16"
    >
      <SectionEdgeGlow direction="forward" />
      <div className="noise-overlay opacity-[0.07]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-8 h-48 w-80 rounded-full bg-arena-neon/20 blur-3xl"
      />

      <Container className="relative">
        <SectionHeader
          number="03"
          title="Special Offers"
          description="Limited time. More play. Bigger fun."
          className="mb-8 md:mb-10 [&>p]:text-sm [&>p]:text-white/70 md:[&>p]:text-base"
          action={
            <Link
              to={APP_ROUTES.offers}
              className="inline-flex items-center gap-2 border-b border-arena-neon/80 pb-0.5 font-body text-xs font-semibold uppercase tracking-[0.16em] text-arena-neon transition hover:border-arena-neon hover:text-arena-brand-peach"
            >
              View All Offers
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </Container>
    </section>
  );
}
