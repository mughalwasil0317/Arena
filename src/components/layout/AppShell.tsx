import type { PropsWithChildren } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-arena-bg text-white">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
