import { LegalPage } from '@/components/layout/LegalPage';
import { BRAND } from '@/features/landing/data/landingContent';

export function TermsPage() {
  return (
    <LegalPage number="LEGAL" title="Terms & Conditions" updated="November 5, 2026">
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          1. Welcome to Arena 51
        </h2>
        <p>
          These Terms & Conditions govern your use of the {BRAND.name} website, booking tools, and
          in-venue services at our gaming lounge in {BRAND.location}. By visiting our site, creating
          an account, booking a station, or playing on our premises, you agree to these terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          2. Eligibility & Conduct
        </h2>
        <p>
          Guests should use stations responsibly and respect staff, other players, and Arena
          equipment. Harassment, cheating in official tournaments, vandalism, or misuse of hardware
          may result in session termination, membership suspension, or a ban from future visits
          without refund where misconduct is confirmed.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          3. Bookings, Rates & Memberships
        </h2>
        <p>
          Standard rates, offers, and membership benefits are shown on the site and may change
          without prior notice. A booking is confirmed only after availability is verified and
          payment (if required) is completed. Late arrivals may lose unused time. Cancellations and
          reschedules follow the policy shared at booking time or by Arena staff.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          4. Tournaments & Events
        </h2>
        <p>
          Tournament formats, prize pools, and entry rules are event-specific. Arena 51 may delay,
          modify, or cancel events for safety, technical, or operational reasons. Prize claims must
          follow the published event rules and any identity checks requested by staff.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          5. Equipment & Liability
        </h2>
        <p>
          Stations, peripherals, and simulators remain Arena 51 property. Guests are responsible for
          damage caused by negligence or misuse. Arena 51 is not liable for lost personal items,
          game progress on personal accounts, or interruptions caused by power, network, or platform
          outages beyond our reasonable control.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          6. Online Content
        </h2>
        <p>
          Website copy, images, branding, and offers are for information only. We may update pages
          at any time. Unauthorized scraping, account sharing that violates platform rules, or
          attempts to disrupt our systems are prohibited.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold uppercase tracking-[0.1em] text-white">
          7. Contact
        </h2>
        <p>
          Questions about these terms can be raised with Arena 51 staff at our Qasimabad location
          ({BRAND.address}) during operating hours: {BRAND.hours}.
        </p>
      </section>
    </LegalPage>
  );
}
