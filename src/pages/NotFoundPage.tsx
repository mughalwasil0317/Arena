import { AppShell } from '@/components/layout/AppShell';
import { SafeLink } from '@/components/ui';
import { APP_ROUTES } from '@/constants';

export function NotFoundPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-20">
        <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.08em]">
          Page not found
        </h1>
        <p className="text-white/70">The page you requested does not exist.</p>
        <SafeLink href={APP_ROUTES.home} className="text-arena-neon underline">
          Back to home
        </SafeLink>
      </div>
    </AppShell>
  );
}
