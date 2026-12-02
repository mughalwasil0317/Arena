import { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Container } from '@/components/layout/Container';
import { APP_ROUTES } from '@/constants';
import { GALLERY_ITEMS } from '@/features/landing/data/galleryContent';
import { cn } from '@/utils/cn';
import { sanitizeText } from '@/utils/security';

export function GalleryPage() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeItem = GALLERY_ITEMS.find((item) => item.id === activeId) ?? null;

  return (
    <AppShell>
      <section className="relative overflow-hidden border-b border-white/5 bg-black py-10 md:py-14">
        <div className="noise-overlay opacity-[0.07]" />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-96 rounded-full bg-arena-neon/20 blur-3xl"
        />

        <Container className="relative">
          <Link
            to={APP_ROUTES.home}
            className="mb-6 inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-arena-neon transition hover:text-arena-brand-peach"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to Home
          </Link>

          <div className="mb-8 flex flex-col gap-2 md:mb-10">
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-arena-neon">04</p>
            <h1 className="font-display text-3xl font-bold uppercase tracking-[0.08em] text-white md:text-5xl">
              Arena Gallery
            </h1>
            <p className="max-w-xl text-base text-white/70">
              Immersive setups. Premium equipment. A look inside the space built for real gamers.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
            {GALLERY_ITEMS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={cn(
                  'group relative overflow-hidden rounded-xl border border-white/10 bg-arena-panel text-left transition',
                  'hover:border-arena-neon/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arena-neon/60',
                  index === 0 && 'sm:col-span-2 xl:col-span-2',
                )}
              >
                <div
                  className={cn(
                    'arena-media-frame relative overflow-hidden',
                    index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]',
                  )}
                >
                  <img
                    src={item.imageSrc}
                    alt={sanitizeText(item.title)}
                    className="arena-media-theme absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-white md:text-base">
                    {sanitizeText(item.title)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-white/65">{sanitizeText(item.description)}</p>
                </div>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {activeItem ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={sanitizeText(activeItem.title)}
          onClick={() => setActiveId(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setActiveId(null);
          }}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-arena-panel shadow-[0_0_40px_rgba(255,131,41,0.12)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition hover:border-arena-neon/60 hover:text-arena-neon"
              aria-label="Close gallery preview"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
            <img
              src={activeItem.imageSrc}
              alt={sanitizeText(activeItem.title)}
              className="arena-media-theme max-h-[72vh] w-full object-cover"
            />
            <div className="border-t border-white/10 px-5 py-4">
              <p className="font-display text-base font-semibold uppercase tracking-[0.12em] text-white">
                {sanitizeText(activeItem.title)}
              </p>
              <p className="mt-1 text-sm text-white/65">{sanitizeText(activeItem.description)}</p>
            </div>
          </div>
        </div>
      ) : null}
    </AppShell>
  );
}
