import Link from 'next/link';
import { CONTACT_INFO } from '@/data/esportsData';
import { createPageMetadata } from '@/utils/metadata';

export const metadata = createPageMetadata(
  'Privacy Policy',
  'Learn what information BITPeSports receives through this website, why contact submissions are stored, and how to manage optional analytics.',
  '/privacy'
);

const sectionClass = 'policy-section';

export default function PrivacyPolicyPage() {
  return (
    <main className="site-page-shell">
      <header className="policy-header">
        <span className="font-label-mono-sm uppercase tracking-widest text-[#cdf200]">POLICIES // DATA & PRIVACY</span>
        <h1 className="font-headline-xl text-white">Privacy policy</h1>
        <p className="font-body-lg text-[#c2cad6]">Last updated November 27, 2026</p>
      </header>
      <div className="policy-content">
        <section className={sectionClass}>
          <h2>Information you provide</h2>
          <p>When you use the contact form, the site receives the name, email address, inquiry topic, game, and message you submit. Please do not include passwords, payment details, or other sensitive information.</p>
        </section>
        <section className={sectionClass}>
          <h2>How submissions are used</h2>
          <p>Contact submissions are stored in the club’s application database so authorized administrators can review and respond. If the club’s email integration is configured, the message may also be sent to the configured club inbox through Resend. The site does not publish contact submissions publicly.</p>
        </section>
        <section className={sectionClass}>
          <h2>Site operations and third parties</h2>
          <p>The website is hosted on Vercel. The page also requests fonts from Google Fonts, which means your browser connects to Google to retrieve those font files. Hosting providers may process technical request data to deliver and secure the service.</p>
          <p>Optional Vercel Analytics is not loaded unless you accept it in the consent banner. Your choice is saved in this browser’s local storage under <code>bitpesports-analytics-consent</code>; use Cookie settings in the footer to change or withdraw that choice. If browser storage is disabled, the choice applies only for the current visit.</p>
        </section>
        <section className={sectionClass}>
          <h2>Retention and access</h2>
          <p>Contact messages remain in the application database until an authorized administrator removes them or the database is otherwise managed. This site does not currently describe a fixed automatic deletion schedule. Access to the private inbox is restricted by the application’s administrator roles.</p>
        </section>
        <section className={sectionClass}>
          <h2>Your choices and questions</h2>
          <p>You can decline optional analytics or change your choice at any time using Cookie settings in the footer. For questions about a contact submission or this notice, use the <Link href="/contact">contact page</Link> or email <a href={`mailto:${CONTACT_INFO.mail}`}>{CONTACT_INFO.mail}</a>.</p>
          <p>This notice describes the website’s current implementation and is not legal advice. The club should review it against its actual institutional, hosting, email, and records-retention practices.</p>
        </section>
      </div>
    </main>
  );
}