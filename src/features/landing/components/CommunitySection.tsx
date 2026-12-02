import { Link } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { Container } from '@/components/layout/Container';
import { Button, SectionEdgeGlow, SectionHeader } from '@/components/ui';
import { APP_ROUTES, SECTION_IDS } from '@/constants';
import communityBg from '@/assets/landing/community/arena-community-bg.jpg';
import { CommunityCard } from './CommunityCard';

export function CommunitySection() {
  const cards = useAppSelector((state) => state.community.items);

  return (
    <section
      id={SECTION_IDS.tournaments}
      className="relative overflow-hidden border-b border-white/5 bg-black py-8 sm:py-9 md:py-11"
    >
      <SectionEdgeGlow direction="reverse" />
      <div className="arena-media-frame absolute inset-0 overflow-hidden lg:left-[42%]">
        <img
          src={communityBg}
          alt="Gamers competing in the Arena 51 lounge"
          className="arena-media-theme absolute inset-0 h-full w-full object-cover object-[60%_center]"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/55 lg:bg-gradient-to-l lg:from-transparent lg:via-black/45 lg:to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/45 lg:via-transparent lg:to-black/30" />
      </div>
      <div className="noise-overlay opacity-[0.08]" />

      <Container className="relative py-2">
        <SectionHeader
          number="06"
          title="Community & Tournaments"
          description="Play together. Compete. Be part of the Arena."
          className="mb-5 max-w-2xl md:mb-6"
        />

        <div className="grid items-center gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {cards.map((card) => (
              <CommunityCard key={card.id} item={card} />
            ))}
          </div>

          <div className="relative flex flex-col justify-between gap-5 lg:pl-4">
            <p className="font-display text-3xl font-bold uppercase leading-[1.05] tracking-[0.08em] text-arena-neon text-glow md:text-4xl">
              Play
              <br />
              Compete
              <br />
              Connect
            </p>

            <div className="flex justify-start lg:justify-end">
              <Link to={APP_ROUTES.events} className="inline-flex w-full sm:w-auto">
                <Button variant="outline" showArrow size="sm" className="w-full sm:w-auto">
                  View All Events
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
