import { Clock, MapPin } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { HeroBookButton, IconText, SectionEdgeGlow } from '@/components/ui';
import { BRAND } from '../data/landingContent';
import { openWhatsAppBooking } from '../utils/openWhatsAppBooking';
import { SECTION_IDS } from '@/constants';
import heroBg from '@/assets/brand/arena-hero-bg.jpg';

function HudCorners() {
  return (
    <>
      <span className="pointer-events-none absolute left-3 top-3 h-8 w-8 border-l border-t border-arena-neon/50 md:left-5 md:top-5" />
      <span className="pointer-events-none absolute right-3 top-3 h-8 w-8 border-r border-t border-arena-neon/50 md:right-5 md:top-5" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-8 w-8 border-b border-l border-arena-neon/50 md:bottom-5 md:left-5" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-8 w-8 border-b border-r border-arena-neon/50 md:bottom-5 md:right-5" />
    </>
  );
}

export function HeroSection() {
  return (
    <section
      id={SECTION_IDS.home}
      className="relative overflow-hidden border-b border-white/5"
    >
      <div className="arena-media-frame absolute inset-0 overflow-hidden">
        <img
          src={heroBg}
          alt="Arena 51 gaming lounge"
          className="arena-media-theme absolute inset-0 h-full w-full object-cover object-[62%_center] sm:object-[70%_center]"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/35" />
        <div className="noise-overlay opacity-[0.12]" />
      </div>

      <HudCorners />
      <SectionEdgeGlow direction="forward" />

      <Container className="relative flex min-h-[52vh] flex-col justify-center py-8 sm:min-h-[58vh] sm:py-12 md:min-h-[68vh] md:py-16 lg:min-h-[72vh] lg:py-20">
        <p className="font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-arena-neon sm:text-xs sm:tracking-[0.28em] md:text-sm md:tracking-[0.32em]">
          {BRAND.tagline}
        </p>

        <h1 className="mt-3 max-w-4xl font-display text-[2.1rem] font-extrabold uppercase leading-[0.98] tracking-[0.03em] sm:mt-4 sm:text-4xl md:text-6xl lg:text-7xl xl:text-[5.25rem]">
          <span className="block text-white">Your Next</span>
          <span className="mt-1 block text-arena-neon text-glow">Game Awaits</span>
        </h1>

        <p className="mt-3 max-w-lg font-body text-xs font-semibold uppercase tracking-[0.12em] text-arena-neon sm:mt-5 sm:text-sm sm:tracking-[0.2em] md:max-w-none md:text-base">
          PC Gaming / PS5 / Racing Simulator / & More
        </p>

        <div className="mt-5 sm:mt-8 md:mt-9">
          <HeroBookButton onClick={openWhatsAppBooking} />
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-10 md:mt-10">
          <IconText icon={MapPin} text={BRAND.location} className="text-white" />
          <IconText icon={Clock} text={BRAND.hours} className="text-white" />
        </div>
      </Container>
    </section>
  );
}
