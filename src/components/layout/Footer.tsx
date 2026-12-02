import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Logo } from '@/components/layout/Logo';
import { ComingSoonDialog } from '@/components/ui/ComingSoonDialog';
import { IconText, SafeLink, SectionEdgeGlow } from '@/components/ui';
import {
  ARENA_LOCATION,
  BRAND,
  CONTACT,
  SOCIAL_LINKS,
} from '@/features/landing/data/landingContent';
import { APP_ROUTES, SECTION_IDS } from '@/constants';
import { sanitizeText } from '@/utils/security';

function SocialIcon({ icon }: { icon: (typeof SOCIAL_LINKS)[number]['icon'] }) {
  const common = 'h-5 w-5 fill-current';

  switch (icon) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden>
          <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm0 2A2.5 2.5 0 1 1 9.5 12 2.5 2.5 0 0 1 12 9.5zm5.25-3.75a1 1 0 1 0 1 1 1 1 0 0 0-1-1z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden>
          <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden>
          <path d="M23 12.2s0-3.1-.4-4.5c-.2-.9-.9-1.6-1.8-1.8C19.4 5.5 12 5.5 12 5.5s-7.4 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9.1 1 12.2 1 12.2s0 3.1.4 4.5c.2.9.9 1.6 1.8 1.8 1.4.4 8.8.4 8.8.4s7.4 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.5.4-4.5zM9.8 15.5v-6.6l6.3 3.3-6.3 3.3z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden>
          <path d="M14.5 3h2.1c.2 1.7 1.3 3.2 2.9 3.9v2.2c-1.2-.1-2.3-.5-3.2-1.2v6.3a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v2.4a3.4 3.4 0 1 0 2.5 3.3V3z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden>
          <path d="M4 4h4.1l4 5.6L16.8 4H20l-6.2 7.2L20.3 20h-4.1l-4.4-6.1L7.2 20H4l6.6-7.6L4 4z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Footer() {
  const [comingSoon, setComingSoon] = useState<{ open: boolean; platform: string }>({
    open: false,
    platform: '',
  });

  return (
    <footer
      id={SECTION_IDS.location}
      className="relative overflow-hidden border-t border-white/5 bg-[#0a0605]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400' viewBox='0 0 800 400'%3E%3Cg fill='none' stroke='%23d52d13' stroke-opacity='0.28' stroke-width='1'%3E%3Cpath d='M0 80c60 20 120-20 180 0s120 40 180 10 120-50 180-20 120 50 180 20 80-10 80-10'/%3E%3Cpath d='M0 160c70 10 110-30 170-10s130 45 190 15 110-40 170-15 140 40 190 10 80-5 80-5'/%3E%3Cpath d='M0 240c55 25 130-15 190 5s120 35 175 5 125-45 185-15 130 40 170 10 80 0 80 0'/%3E%3Cpath d='M0 320c80 15 140-25 200-5s110 40 180 10 130-35 180-10 120 30 160 5 80-5 80-5'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <SectionEdgeGlow direction="reverse" placement="top" />
      <div className="noise-overlay opacity-[0.08]" />

      <Container className="relative grid gap-8 py-10 sm:gap-10 sm:py-12 lg:grid-cols-[1.1fr_0.8fr_1.1fr] lg:items-center lg:py-14">
        <div className="flex flex-col items-center space-y-5 text-center lg:items-start lg:text-left">
          <Logo variant="vertical" />
          <div className="flex flex-col items-center space-y-2.5 lg:items-start">
            <IconText
              icon={MapPin}
              text={BRAND.location}
              className="justify-center lg:justify-start"
            />
            <IconText
              icon={MapPin}
              text={BRAND.hours}
              className="justify-center lg:justify-start"
            />
            <SafeLink
              href={CONTACT.whatsappUrl}
              external
              className="inline-flex text-sm text-white/80 transition hover:text-arena-neon"
              aria-label="WhatsApp Arena 51"
            >
              WhatsApp {CONTACT.whatsappDisplay}
            </SafeLink>
          </div>
        </div>

        <div className="flex items-center justify-center lg:justify-center">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-6">
            {SOCIAL_LINKS.map((link) => {
              const label = sanitizeText(link.label);

              if (link.comingSoon) {
                return (
                  <button
                    key={link.id}
                    type="button"
                    aria-label={label}
                    onClick={() => setComingSoon({ open: true, platform: label })}
                    className="text-white/80 transition hover:text-arena-neon"
                  >
                    <SocialIcon icon={link.icon} />
                  </button>
                );
              }

              return (
                <SafeLink
                  key={link.id}
                  href={link.href}
                  external
                  aria-label={label}
                  className="text-white/80 transition hover:text-arena-neon"
                >
                  <SocialIcon icon={link.icon} />
                </SafeLink>
              );
            })}
          </div>
        </div>

        <SafeLink
          href={ARENA_LOCATION.mapsUrl}
          external
          className="group relative mx-auto block w-full max-w-md overflow-hidden rounded-2xl border border-arena-neon/55 shadow-[0_0_24px_rgba(255,131,41,0.12)] lg:mx-0 lg:max-w-none"
          aria-label="Find Arena 51 on Google Maps"
        >
          <div className="relative h-40 md:h-44">
            <iframe
              title="Arena 51 Gaming Zone location map"
              src={ARENA_LOCATION.embedUrl}
              className="pointer-events-none absolute inset-0 h-full w-full border-0 grayscale contrast-125 brightness-75 saturate-50"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-hidden
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/55" />
            <div className="absolute inset-0 flex items-center justify-between gap-3 px-4 md:px-5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-arena-neon/70 bg-black/50 text-arena-neon shadow-[0_0_18px_rgba(255,131,41,0.35)]">
                <MapPin className="h-4 w-4" aria-hidden />
              </span>
              <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-white transition group-hover:text-arena-neon md:text-sm">
                Find Us on Google Maps
                <ArrowRight className="h-4 w-4 text-arena-neon" aria-hidden />
              </span>
            </div>
          </div>
        </SafeLink>
      </Container>

      <div className="relative border-t border-white/10">
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 h-10 w-16 bg-arena-neon/80 [clip-path:polygon(0_100%,0_0,100%_100%)] opacity-90"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-0 h-10 w-16 bg-arena-neon/80 [clip-path:polygon(100%_100%,0_100%,100%_0)] opacity-90"
        />

        <Container className="relative flex flex-col gap-3 px-5 py-5 text-sm text-white/70 sm:px-6 sm:py-4 md:flex-row md:items-center md:justify-between md:px-12">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Arena 51. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <Link to={APP_ROUTES.terms} className="transition hover:text-arena-neon">
              Terms & Conditions
            </Link>
            <span aria-hidden className="text-white/35">
              |
            </span>
            <Link to={APP_ROUTES.privacy} className="transition hover:text-arena-neon">
              Privacy Policy
            </Link>
          </div>
        </Container>
      </div>

      <ComingSoonDialog
        open={comingSoon.open}
        platform={comingSoon.platform}
        onClose={() => setComingSoon({ open: false, platform: '' })}
      />
    </footer>
  );
}
