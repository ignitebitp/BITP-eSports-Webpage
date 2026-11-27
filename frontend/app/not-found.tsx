import Link from 'next/link';
import { ArrowLeft, CalendarDays } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="site-page-shell flex-grow flex items-center justify-center py-16 sm:py-24">
      <section className="not-found-panel" aria-labelledby="not-found-title">
        <span className="font-label-mono-sm uppercase tracking-widest text-[#cdf200]">ERROR // 404</span>
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1 id="not-found-title" className="font-headline-xl text-white">This page missed the bracket.</h1>
        <p className="font-body-lg text-[#c2cad6]">That link may be out of date, or the page may have moved. Head back to the main stage or check the current events schedule.</p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link className="cookie-consent-primary" href="/"><ArrowLeft aria-hidden="true" className="h-4 w-4" /> Return home</Link>
          <Link className="cookie-consent-secondary" href="/events"><CalendarDays aria-hidden="true" className="h-4 w-4" /> View events</Link>
        </div>
      </section>
    </main>
  );
}