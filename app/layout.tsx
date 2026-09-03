import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';

const display = Cormorant_Garamond({ variable: '--font-display', subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'] });
const sans = Manrope({ variable: '--font-sans-custom', subsets: ['latin'], weight: ['400', '500', '600', '700'] });

export const metadata: Metadata = {
  title: 'Night Vibe | Dining · Cocktails · Billiards',
  description: 'Middag blir natt. Natten blir ett minne. Upptäck Night Vibe.',
  openGraph: {
    title: 'Night Vibe',
    description: 'Dining · Cocktails · Billiards',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Night Vibe' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Night Vibe',
    description: 'Dining · Cocktails · Billiards',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sv"><body className={`${display.variable} ${sans.variable}`}>{children}</body></html>;
}
