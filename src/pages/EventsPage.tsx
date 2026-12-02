import { ArrowLeft, CalendarDays, Trophy, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Container } from '@/components/layout/Container';
import { APP_ROUTES } from '@/constants';
import { COMMUNITY_EVENTS } from '@/features/landing/data/eventsContent';
import { cn } from '@/utils/cn';
import { sanitizeText } from '@/utils/security';

const KIND_META = {
  tournament: { label: 'Tournament', Icon: Trophy },
  squad: { label: 'Squad', Icon: Users },
  community: { label: 'Community', Icon: CalendarDays },
} as const;

export function EventsPage() {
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
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-arena-neon">06</p>
            <h1 className="font-display text-3xl font-bold uppercase tracking-[0.08em] text-white md:text-5xl">
              All Events
            </h1>
            <p className="max-w-xl text-base text-white/70">
              Play together. Compete. Be part of the Arena — tournaments, squad nights, and community drops.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {COMMUNITY_EVENTS.map((event) => {
              const meta = KIND_META[event.kind];
              const Icon = meta.Icon;

              return (
                <article
                  key={event.id}
                  className={cn(
                    'rounded-2xl border border-white/10 bg-arena-panel/70 p-5 transition',
                    'hover:border-arena-neon/45',
                  )}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.14em] text-arena-neon">
                      <Icon className="h-4 w-4" aria-hidden strokeWidth={1.6} />
                      {meta.label}
                    </span>
                    <span className="text-xs uppercase tracking-[0.12em] text-white/45">
                      {sanitizeText(event.game)}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-semibold uppercase tracking-[0.08em] text-white">
                    {sanitizeText(event.title)}
                  </h2>

                  <dl className="mt-4 space-y-2 text-sm text-white/70">
                    <div className="flex justify-between gap-3">
                      <dt className="text-white/45">Date</dt>
                      <dd>{sanitizeText(event.date)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-white/45">Time</dt>
                      <dd>{sanitizeText(event.time)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-white/45">Reward</dt>
                      <dd className="text-right text-arena-neon">{sanitizeText(event.prize)}</dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </AppShell>
  );
}
