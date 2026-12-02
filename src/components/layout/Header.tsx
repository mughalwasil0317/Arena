import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SafeLink } from '@/components/ui';
import { Container } from '@/components/layout/Container';
import { Logo } from '@/components/layout/Logo';
import { scrollToSectionId } from '@/components/common/ScrollManager';
import { NAV_ITEMS } from '@/features/landing/data/landingContent';
import { openWhatsAppBooking } from '@/features/landing/utils/openWhatsAppBooking';
import { APP_ROUTES, SECTION_IDS } from '@/constants';
import { cn } from '@/utils/cn';
import { sanitizeText } from '@/utils/security';

function navHash(href: string): string {
  const hashIndex = href.indexOf('#');
  return hashIndex >= 0 ? href.slice(hashIndex) : '';
}

function BookNowButton({
  onClick,
  className,
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-arena-neon bg-transparent py-1.5 pl-3.5 pr-2 font-body text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-arena-neon/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arena-neon/50 sm:gap-2.5 sm:py-2 sm:pl-4 sm:pr-2.5 sm:text-xs sm:tracking-[0.14em] md:pl-5 md:pr-3 md:tracking-[0.16em]',
        className,
      )}
    >
      <span className="whitespace-nowrap">Book Now</span>
      <span
        className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-arena-neon text-arena-neon sm:h-7 sm:w-7"
        aria-hidden
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current stroke-[1.8]">
          <path d="M3 8h9M8 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}

const NAV_SECTION_IDS = NAV_ITEMS.map((item) =>
  navHash(item.href).replace(/^#/, ''),
).filter(Boolean);

const SCROLL_SPY_OFFSET_PX = 128;
const NAV_LOCK_MS = 1200;

function getActiveSectionId(offsetPx: number): string {
  let currentId = NAV_SECTION_IDS[0] ?? SECTION_IDS.home;

  for (const id of NAV_SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top - offsetPx <= 0) {
      currentId = id;
    }
  }

  const doc = document.documentElement;
  const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 8;
  if (atBottom) {
    currentId = NAV_SECTION_IDS[NAV_SECTION_IDS.length - 1] ?? currentId;
  }

  return currentId;
}

export function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(`#${SECTION_IDS.home}`);
  const lockRef = useRef<string | null>(null);
  const unlockTimerRef = useRef<number>(0);
  const rafRef = useRef(0);

  const unlockSpy = useCallback(() => {
    lockRef.current = null;
    if (unlockTimerRef.current) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = 0;
    }
  }, []);

  const lockSpyTo = useCallback(
    (sectionId: string) => {
      lockRef.current = sectionId;
      setActive(`#${sectionId}`);
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
      // Safety unlock if scrollend never fires (older browsers / interrupted scrolls)
      unlockTimerRef.current = window.setTimeout(() => {
        unlockSpy();
      }, NAV_LOCK_MS);
    },
    [unlockSpy],
  );

  useEffect(() => {
    if (location.pathname !== APP_ROUTES.home) {
      setActive('');
      unlockSpy();
      return undefined;
    }

    const syncFromScroll = () => {
      const measuredId = getActiveSectionId(SCROLL_SPY_OFFSET_PX);

      // Keep clicked tab locked until that section actually becomes the spy target
      if (lockRef.current) {
        if (measuredId === lockRef.current) {
          unlockSpy();
        } else {
          return;
        }
      }

      const next = `#${measuredId}`;
      setActive((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        syncFromScroll();
      });
    };

    const onScrollEnd = () => {
      if (!lockRef.current) return;
      unlockSpy();
      syncFromScroll();
    };

    syncFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('scrollend', onScrollEnd);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
    };
  }, [location.pathname, unlockSpy]);

  const goToSection = (href: string) => {
    const hash = navHash(href);
    const sectionId = hash.replace(/^#/, '') || SECTION_IDS.home;
    lockSpyTo(sectionId);
    setOpen(false);

    if (location.pathname !== APP_ROUTES.home) {
      void navigate({ pathname: APP_ROUTES.home, hash: sectionId });
      return;
    }

    if (location.hash.replace(/^#/, '') === sectionId) {
      scrollToSectionId(sectionId);
      return;
    }

    void navigate({ pathname: APP_ROUTES.home, hash: sectionId });
  };

  const bookNow = () => {
    setOpen(false);
    openWhatsAppBooking();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-[2px]">
      <Container className="grid h-[72px] grid-cols-[auto_1fr_auto] items-center gap-3 sm:h-[80px] sm:gap-4 md:h-[88px] xl:grid-cols-[1fr_auto_1fr]">
        <div className="min-w-0 justify-self-start">
          <Logo className="shrink-0" />
        </div>

        <nav
          className="hidden items-center justify-center gap-5 xl:flex xl:gap-8"
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const label = sanitizeText(item.label);
            const hash = navHash(item.href);
            const isActive = active === hash;
            return (
              <SafeLink
                key={item.href}
                href={item.href}
                className={cn(
                  'relative pb-1 font-body text-[11px] font-semibold uppercase tracking-[0.2em] transition xl:text-xs',
                  isActive ? 'text-arena-neon' : 'text-white hover:text-arena-neon/90',
                )}
                onClick={(event) => {
                  event.preventDefault();
                  goToSection(item.href);
                }}
              >
                {label}
                {isActive ? (
                  <span className="absolute bottom-0 left-0 h-[2px] w-full bg-arena-neon shadow-[0_0_8px_rgba(255,131,41,0.55)]" />
                ) : null}
              </SafeLink>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <BookNowButton onClick={bookNow} className="hidden sm:inline-flex" />
          <button
            type="button"
            className="inline-flex rounded-md p-2 text-white xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-white/5 bg-black py-4 xl:hidden">
          <Container>
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              {NAV_ITEMS.map((item) => {
                const hash = navHash(item.href);
                const isActive = active === hash;
                return (
                  <SafeLink
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'font-body text-sm font-semibold uppercase tracking-[0.16em]',
                      isActive ? 'text-arena-neon' : 'text-white/85',
                    )}
                    onClick={(event) => {
                      event.preventDefault();
                      goToSection(item.href);
                    }}
                  >
                    {sanitizeText(item.label)}
                  </SafeLink>
                );
              })}
              <BookNowButton onClick={bookNow} className="mt-2 w-full justify-between" />
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
