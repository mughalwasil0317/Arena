import { LegalPage } from '@/components/layout/LegalPage';
import { BRAND } from '@/features/landing/data/landingContent';

export function PrivacyPage() {
  return (
    <LegalPage number="LEGAL" title="Privacy Policy" updated="November 5, 2026">
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          1. Overview
        </h2>
        <p>
          {BRAND.name} (“we”, “us”) respects your privacy. This policy explains what information we
          collect when you use our website, contact us, book sessions, join memberships, or visit
          our lounge in {BRAND.location}, and how we use that information.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          2. Information We Collect
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <span className="text-white/90">Contact details</span> — name, phone number, email, or
            social handles you share for bookings and updates.
          </li>
          <li>
            <span className="text-white/90">Booking & membership data</span> — station preferences,
            session times, payment references, and membership status.
          </li>
          <li>
            <span className="text-white/90">Technical data</span> — browser type, device basics, and
            approximate location derived from IP when you browse the site.
          </li>
          <li>
            <span className="text-white/90">Venue interactions</span> — tournament registrations and
            feedback shared with staff.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          3. How We Use Your Information
        </h2>
        <p>
          We use your data to confirm bookings, manage memberships, run tournaments, improve the
          lounge experience, respond to inquiries, and send optional offers or event alerts when you
          opt in. We do not sell your personal information.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          4. Sharing & Processors
        </h2>
        <p>
          Limited data may be processed by trusted providers that help us run payments, messaging,
          analytics, or hosting. Those providers may only use your information to deliver services
          for Arena 51. We may also disclose information if required by law or to protect guests,
          staff, and property.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          5. Cookies & Local Storage
        </h2>
        <p>
          Our site may use essential cookies or local storage for login sessions, preferences, and
          basic performance. You can control cookies through your browser settings; some features
          may not work if essential storage is blocked.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          6. Retention & Security
        </h2>
        <p>
          We keep personal data only as long as needed for bookings, memberships, legal obligations,
          or dispute resolution. We apply reasonable technical and organizational measures, but no
          online system is fully risk-free—please use strong passwords where accounts exist.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          7. Your Choices
        </h2>
        <p>
          You may request access, correction, or deletion of personal data we hold about you, or
          opt out of marketing messages, by contacting Arena 51 staff. Some records may be retained
          where the law requires it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          8. Contact
        </h2>
        <p>
          For privacy questions, visit us at {BRAND.address} during {BRAND.hours}, or reach out
          through our Instagram / TikTok channels listed in the footer.
        </p>
      </section>
    </LegalPage>
  );
}
