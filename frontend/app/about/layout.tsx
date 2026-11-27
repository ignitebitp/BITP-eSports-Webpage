import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/metadata';

export const metadata: Metadata = createPageMetadata(
  'About the Club',
  'Meet BITPeSports, the student-led campus community for competitive esports, casual gaming, production, and student leadership.',
  '/about'
);

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}