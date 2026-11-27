import Link from 'next/link';
import { createPageMetadata } from '@/utils/metadata';

export const metadata = createPageMetadata(
  'Terms and Conditions',
  'Read the terms for using BITPeSports website content, contact forms, event information, and links to external services.',
  '/terms'
);

export default function TermsPage() {
  return (
    <main className="site-page-shell">
      <header className="policy-header">
        <span className="font-label-mono-sm uppercase tracking-widest text-[#cdf200]">POLICIES // SITE USE</span>
        <h1 className="font-headline-xl text-white">Terms and conditions</h1>
        <p className="font-body-lg text-[#c2cad6]">Last updated November 27, 2026</p>
      </header>
      <div className="policy-content">
        <section className="policy-section">
          <h2>Using this website</h2>
          <p>Use this site lawfully and do not interfere with its operation, attempt unauthorized access, submit abusive or misleading material, or use automated requests to disrupt the service. Contact-form submissions should be accurate and relevant to the club.</p>
        </section>
        <section className="policy-section">
          <h2>Events and club information</h2>
          <p>Schedules, rosters, results, and other club information are provided for general information and may change. Confirm event details with the club before making plans; an event listing is not a guarantee of availability or participation.</p>
        </section>
        <section className="policy-section">
          <h2>External services and game brands</h2>
          <p>Links to Discord, Instagram, and other services take you to third-party sites that have their own terms and privacy practices. BITPeSports is a student esports community; game names and marks belong to their respective owners, and their appearance here does not imply endorsement by a publisher.</p>
        </section>
        <section className="policy-section">
          <h2>Website availability and updates</h2>
          <p>The site and its information are provided as-is for general club communication. Features, pages, and content may be updated or unavailable at times. Nothing on this site replaces official event rules, institutional policies, or instructions from event organizers.</p>
        </section>
        <section className="policy-section">
          <h2>Privacy and questions</h2>
          <p>Contact-form handling and optional analytics are described in the <Link href="/privacy">Privacy policy</Link>. Questions about these terms can be sent through the <Link href="/contact">contact page</Link>.</p>
          <p>These terms are a starting point for the website and should be reviewed by the club and its institution before being treated as final legal terms.</p>
        </section>
      </div>
    </main>
  );
}