import { Container } from '@/components/layout/Container';
import { SectionEdgeGlow, SectionHeader } from '@/components/ui';
import { POPULAR_GAMES, SERVICES } from '../data/landingContent';
import { ServiceCard } from './ServiceCard';
import { SECTION_IDS } from '@/constants';
import { sanitizeText } from '@/utils/security';
import setupPhoto from '@/assets/landing/games-services-setup.jpg';

export function GamesServicesSection() {
  return (
    <section
      id={SECTION_IDS.games}
      className="relative overflow-hidden border-b border-white/5 bg-[#0a0605]"
    >
      <SectionEdgeGlow direction="reverse" />

      {/* Small/medium: photo as section background */}
      <div className="arena-media-frame pointer-events-none absolute inset-0 overflow-hidden lg:hidden">
        <img
          src={setupPhoto}
          alt=""
          aria-hidden
          className="arena-media-theme absolute inset-0 h-full w-full object-cover object-[78%_center]"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#0a0605]/82" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0605]/90 via-[#0a0605]/70 to-[#0a0605]/92" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50 lg:opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,131,41,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(213,45,19,0.05) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
          maskImage: 'radial-gradient(ellipse at 18% 78%, black 10%, transparent 62%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-72 rounded-full bg-arena-neon/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 z-[1] h-16 w-[42%] bg-gradient-to-l from-arena-neon/30 via-arena-neon/10 to-transparent blur-md"
      />

      {/* Desktop: side photo */}
      <div className="arena-media-frame pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] overflow-hidden lg:block">
        <img
          src={setupPhoto}
          alt="White gaming tower and racing wheel under neon light"
          className="arena-media-theme absolute inset-0 h-full w-full object-cover object-right"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0605] from-0% via-[#0a0605]/75 via-20% to-transparent to-55%" />
      </div>

      <Container className="relative py-8 sm:py-10 md:py-12 lg:py-14">
        <SectionHeader
          number="02"
          title="Games & Services"
          description="Whether you're in it for the competition, the story or just a good time — we've got you covered."
          className="mb-6 max-w-xl md:mb-10 [&>p]:max-w-md [&>p]:text-sm [&>p]:leading-relaxed [&>p]:text-white/70 md:[&>p]:text-base"
        />

        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:w-[64%] lg:grid-cols-4 lg:gap-6 xl:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} item={service} />
          ))}

          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-body text-base font-semibold text-white md:text-lg">
              Popular Games
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:space-y-1.5 lg:gap-0">
              {POPULAR_GAMES.map((game) => (
                <li key={game} className="flex items-center gap-2 text-sm text-white/75 lg:gap-2.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-arena-neon" aria-hidden />
                  {sanitizeText(game)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
