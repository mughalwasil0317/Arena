import { useMemo, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import { AppShell } from '@/components/layout/AppShell';
import { Container } from '@/components/layout/Container';
import { Button, Input } from '@/components/ui';
import { OfferCard } from '@/features/landing/components/OfferCard';
import {
  OFFER_CATEGORY_FILTERS,
  OFFER_CATEGORY_LABELS,
  OFFERS_PER_PAGE,
} from '@/features/landing/data/offersContent';
import type { OfferCategory } from '@/features/landing/types';
import { APP_ROUTES } from '@/constants';
import { cn } from '@/utils/cn';
import { sanitizeText } from '@/utils/security';

type CategoryFilter = 'all' | OfferCategory;

export function OffersPage() {
  const offers = useAppSelector((state) => state.offers.items);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return offers.filter((offer) => {
      const matchesCategory = category === 'all' || offer.category === category;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      const haystack = `${offer.label} ${offer.title} ${offer.description} ${offer.category}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [offers, query, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / OFFERS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * OFFERS_PER_PAGE;
  const pageItems = filtered.slice(pageStart, pageStart + OFFERS_PER_PAGE);

  const updateCategory = (next: CategoryFilter) => {
    setCategory(next);
    setPage(1);
  };

  const updateQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };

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
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-arena-neon">03</p>
            <h1 className="font-display text-3xl font-bold uppercase tracking-[0.08em] text-white md:text-5xl">
              Special Offers
            </h1>
            <p className="max-w-xl text-base text-white/70">
              Limited time. More play. Bigger fun. Browse every drop, filter by type, and grab what fits
              your squad.
            </p>
          </div>

          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <label className="relative w-full max-w-md">
              <span className="sr-only">Search offers</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-arena-neon/80"
                aria-hidden
              />
              <Input
                name="offer-search"
                type="search"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
                placeholder="Search offers…"
                maxLength={80}
                className="pl-10"
              />
            </label>

            <p className="text-sm text-white/50">
              Showing {pageItems.length} of {filtered.length} offers
            </p>
          </div>

          <div
            className="mb-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter offers by category"
          >
            {OFFER_CATEGORY_FILTERS.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => updateCategory(item)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.14em] transition',
                    active
                      ? 'border-arena-neon bg-arena-neon/15 text-arena-neon'
                      : 'border-white/15 text-white/70 hover:border-arena-neon/40 hover:text-white',
                  )}
                >
                  {sanitizeText(OFFER_CATEGORY_LABELS[item])}
                </button>
              );
            })}
          </div>

          {pageItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
              {pageItems.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-white/10 bg-arena-panel/60 px-6 py-16 text-center">
              <p className="font-display text-lg uppercase tracking-[0.12em] text-white">
                No offers found
              </p>
              <p className="mt-2 text-sm text-white/55">
                Try another search term or clear the category filter.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-5"
                onClick={() => {
                  updateQuery('');
                  updateCategory('all');
                }}
              >
                Reset Filters
              </Button>
            </div>
          )}

          {filtered.length > OFFERS_PER_PAGE ? (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="outline"
                size="sm"
                showArrow={false}
                disabled={currentPage <= 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
                Prev
              </Button>

              <div className="flex flex-wrap items-center gap-2">
                {Array.from({ length: totalPages }, (_, index) => {
                  const pageNumber = index + 1;
                  const active = pageNumber === currentPage;
                  return (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => setPage(pageNumber)}
                      className={cn(
                        'min-w-9 rounded-md border px-3 py-1.5 font-body text-sm font-semibold transition',
                        active
                          ? 'border-arena-neon bg-arena-neon text-black'
                          : 'border-white/15 text-white/75 hover:border-arena-neon/50 hover:text-white',
                      )}
                      aria-current={active ? 'page' : undefined}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                aria-label="Next page"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          ) : null}
        </Container>
      </section>
    </AppShell>
  );
}
