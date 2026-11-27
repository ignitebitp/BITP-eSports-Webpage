import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/metadata';

export const metadata: Metadata = createPageMetadata(
  'Campus Events and Tournaments',
  'Browse upcoming BITPeSports tournaments, campus gaming events, match schedules, and competition results.',
  '/events'
);

export default function EventsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}