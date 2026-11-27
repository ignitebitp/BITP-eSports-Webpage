import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/metadata';

export const metadata: Metadata = createPageMetadata(
  'Contact BITPeSports',
  'Contact the BITPeSports student esports club about joining, team tryouts, scrims, events, or partnerships.',
  '/contact'
);

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}