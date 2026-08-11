import type { Metadata } from 'next';
import { Geist, Prata } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/seo';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const displaySerif = Prata({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Mahesh Realty Verse (MRV) | Curated Real Estate Vijayawada, Amaravathi, Chirala',
  description:
    'Discover curated luxury real estate across Vijayawada, Amaravathi, and Chirala. Verified residential villas, apartments, and prime plots with dedicated advisory support.',
  keywords: [
    'Mahesh Realty Verse',
    'MRV',
    'Real Estate Vijayawada',
    'Amaravathi Capital Core',
    'Chirala Beach Villas',
    'Curated Properties Andhra Pradesh',
  ],
  authors: [{ name: 'Mahesh Realty Verse' }],
  icons: {
    icon: [
      { url: '/mrv-logo-clean.png', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/mrv-logo-clean.png',
    apple: '/mrv-logo-clean.png',
  },
  openGraph: {
    title: 'Mahesh Realty Verse — Curated Real Estate',
    description: 'Exclusive properties across Vijayawada, Amaravathi & Chirala.',
    url: SITE_URL,
    siteName: 'Mahesh Realty Verse',
    images: [{ url: '/mrv-logo-clean.png' }],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${displaySerif.variable} scroll-smooth`}>
      <body className="antialiased bg-[#faf8f5] text-[#1a1a24] selection:bg-[#B89A5A] selection:text-[#ffffff] min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
