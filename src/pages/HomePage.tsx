import { AppShell } from '@/components/layout/AppShell';
import { BookingSection } from '@/features/landing/components/BookingSection';
import { CommunitySection } from '@/features/landing/components/CommunitySection';
import { ExperienceSection } from '@/features/landing/components/ExperienceSection';
import { GamesServicesSection } from '@/features/landing/components/GamesServicesSection';
import { HeroSection } from '@/features/landing/components/HeroSection';
import { PricingSection } from '@/features/landing/components/PricingSection';
import { SpecialOffersSection } from '@/features/landing/components/SpecialOffersSection';

export function HomePage() {
  return (
    <AppShell>
      <HeroSection />
      <GamesServicesSection />
      <SpecialOffersSection />
      <ExperienceSection />
      <PricingSection />
      <CommunitySection />
      <BookingSection />
    </AppShell>
  );
}
