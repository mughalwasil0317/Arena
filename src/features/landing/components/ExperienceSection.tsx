import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Button, SectionEdgeGlow } from '@/components/ui';
import { APP_ROUTES, SECTION_IDS } from '@/constants';
import experienceBg from '@/assets/landing/experience/arena-experience-bg.jpg';

export function ExperienceSection() {
  return (
    <section
      id={SECTION_IDS.experience}
      className="relative overflow-hidden border-b border-white/5"
    >
      <SectionEdgeGlow direction="reverse" />
      <div className="arena-media-frame absolute inset-0 overflow-hidden">
        <img
          src={experienceBg}
          alt="Arena 51 gaming floor with neon-lit PC stations"
          className="arena-media-theme absolute inset-0 h-full w-full object-cover object-[68%_center]"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/45 sm:via-black/78 sm:to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/35" />
        <div className="noise-overlay opacity-[0.12]" />
      </div>

      <Container className="relative z-[1] flex min-h-[380px] items-center py-12 sm:min-h-[420px] sm:py-16 md:min-h-[480px] md:py-20">
        <div className="w-full max-w-xl space-y-4 sm:space-y-5 md:space-y-6">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-arena-neon">04</p>
          <h2 className="font-display text-[1.85rem] font-bold uppercase leading-tight tracking-[0.05em] text-white sm:text-3xl sm:tracking-[0.08em] md:text-5xl">
            The Arena Experience
          </h2>
          <p className="max-w-md text-base leading-relaxed text-white/80 md:text-lg">
            Immersive setups. Premium equipment.
            <br className="hidden sm:block" /> A space built for real gamers.
          </p>
          <Link to={APP_ROUTES.gallery} className="inline-flex w-full sm:w-auto">
            <Button variant="outline" showArrow className="w-full sm:w-auto">
              View Gallery
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
