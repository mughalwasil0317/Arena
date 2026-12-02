import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Container } from '@/components/layout/Container';
import { APP_ROUTES } from '@/constants';

interface LegalPageProps {
  number: string;
  title: string;
  updated: string;
  children: ReactNode;
}

export function LegalPage({ number, title, updated, children }: LegalPageProps) {
  return (
    <AppShell>
      <section className="relative overflow-hidden border-b border-white/5 bg-black py-10 md:py-14">
        <div className="noise-overlay opacity-[0.07]" />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-96 rounded-full bg-arena-neon/15 blur-3xl"
        />

        <Container className="relative max-w-3xl">
          <Link
            to={APP_ROUTES.home}
            className="mb-6 inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-arena-neon transition hover:text-arena-brand-peach"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to Home
          </Link>

          <p className="font-display text-sm font-semibold tracking-[0.2em] text-arena-neon">
            {number}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-[0.08em] text-white md:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-white/50">Last updated: {updated}</p>

          <div className="prose-legal mt-8 space-y-6 text-base leading-relaxed text-white/75">
            {children}
          </div>
        </Container>
      </section>
    </AppShell>
  );
}
