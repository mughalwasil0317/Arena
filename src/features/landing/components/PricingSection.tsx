import { useAppSelector } from '@/app/hooks';
import { Container } from '@/components/layout/Container';
import { SectionEdgeGlow, SectionHeader } from '@/components/ui';
import { MembershipCard } from './MembershipCard';
import { RateRow } from './RateRow';
import { SECTION_IDS } from '@/constants';

function PricingAccentMark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 160 48"
      className="pointer-events-none absolute right-0 top-0 h-10 w-28 text-arena-neon/70 md:h-12 md:w-36"
      fill="none"
    >
      <path
        d="M8 30c18-18 36-22 54-14 14 6 22 4 34-6 10-8 22-10 36-4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18 38c16-12 32-16 48-10 12 4 22 2 32-6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M96 12l6-6M108 10l4-8M118 14l8-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

export function PricingSection() {
  const rates = useAppSelector((state) => state.pricing.rates);
  const plans = useAppSelector((state) => state.pricing.plans);

  return (
    <section
      id={SECTION_IDS.pricing}
      className="relative overflow-hidden border-b border-white/5 bg-black py-10 sm:py-14 md:py-16"
    >
      <SectionEdgeGlow direction="forward" />
      <div className="noise-overlay opacity-[0.06]" />
      <Container className="relative">
        <div className="relative">
          <PricingAccentMark />
          <SectionHeader
            number="05"
            title="Pricing & Memberships"
            description="Choose your way to play. More time. More value."
            className="mb-8 md:mb-10"
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.25fr] lg:gap-6">
          <div className="rounded-2xl border border-white/12 bg-arena-panel/70 p-5 md:p-6">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Standard Rates
            </h3>
            <div className="mt-1">
              {rates.map((rate) => (
                <RateRow key={rate.id} item={rate} />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/12 bg-arena-panel/40 p-5 md:p-6">
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Membership Plans
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {plans.map((plan) => (
                <MembershipCard key={plan.id} plan={plan} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
