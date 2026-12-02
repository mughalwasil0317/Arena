import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Container } from '@/components/layout/Container';
import { Button, SectionEdgeGlow, SectionHeader } from '@/components/ui';
import { BookingStepCard } from './BookingStepCard';
import { setActiveStep } from '@/store/slices/bookingSlice';
import { openWhatsAppBooking } from '../utils/openWhatsAppBooking';
import { SECTION_IDS } from '@/constants';
import bookingPromo from '@/assets/landing/booking/arena-booking-promo.jpg';

export function BookingSection() {
  const dispatch = useAppDispatch();
  const { steps, activeStepId } = useAppSelector((state) => state.booking);

  return (
    <section
      id={SECTION_IDS.booking}
      className="relative overflow-hidden border-b border-white/5 bg-black py-10 sm:py-12 md:py-14"
    >
      <SectionEdgeGlow direction="forward" />
      <div className="noise-overlay opacity-[0.06]" />
      <Container className="relative">
        <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8">
          <div>
            <SectionHeader
              number="07"
              title="Booking"
              description="Pick your station, then book instantly on WhatsApp."
              className="mb-6 md:mb-8"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {steps.map((step) => (
                <BookingStepCard
                  key={step.id}
                  step={step}
                  active={step.id === activeStepId}
                  onSelect={(id) => dispatch(setActiveStep(id))}
                />
              ))}
            </div>

            <div className="mt-6 space-y-3 md:mt-7">
              <Button
                variant="primary"
                size="lg"
                showArrow
                onClick={openWhatsAppBooking}
                className="w-full sm:w-auto"
              >
                Book on WhatsApp
              </Button>
              <p className="text-sm text-white/65">
                Chat with us on WhatsApp to confirm your slot instantly.
              </p>
            </div>
          </div>

          <div className="arena-media-frame relative mx-auto aspect-[3/4] w-full max-h-[380px] overflow-hidden rounded-2xl border border-white/12 sm:max-h-[420px] sm:max-w-md lg:mx-0 lg:max-h-[480px] lg:max-w-none lg:justify-self-end lg:self-start">
            <img
              src={bookingPromo}
              alt="Gamer focused under Arena 51 neon light"
              className="arena-media-theme absolute inset-0 h-full w-full object-cover object-[center_20%]"
              decoding="async"
            />
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/75 via-black/25 to-black/20" />
            <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_30%_40%,rgba(255,131,41,0.22),transparent_55%)]" />
            <p className="absolute left-4 top-[40%] z-[2] max-w-[11ch] font-display text-2xl font-bold uppercase leading-[1.05] tracking-[0.06em] text-arena-neon text-glow sm:left-5 sm:top-[42%] sm:text-3xl md:left-6 md:text-4xl">
              Good
              <br />
              Games
              <br />
              Wait For
              <br />
              No One.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
