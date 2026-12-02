import { Route, Routes } from 'react-router-dom';
import { APP_ROUTES } from '@/constants';
import { EventsPage } from '@/pages/EventsPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OffersPage } from '@/pages/OffersPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path={APP_ROUTES.home} element={<HomePage />} />
      <Route path={APP_ROUTES.offers} element={<OffersPage />} />
      <Route path={APP_ROUTES.gallery} element={<GalleryPage />} />
      <Route path={APP_ROUTES.events} element={<EventsPage />} />
      <Route path={APP_ROUTES.terms} element={<TermsPage />} />
      <Route path={APP_ROUTES.privacy} element={<PrivacyPage />} />
      <Route path={APP_ROUTES.login} element={<LoginPage />} />
      <Route path={APP_ROUTES.notFound} element={<NotFoundPage />} />
    </Routes>
  );
}
