import type { Metadata, Viewport } from 'next';
import React from 'react';
import { Inter, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import { trails } from '../../data/trails';

const TRAIL_COUNT = trails.length; // computed at build time — currently 109
// Round down to nearest 10 for the badge text e.g. 109 → "100+"
const TRAIL_COUNT_BADGE = `${Math.floor(TRAIL_COUNT / 10) * 10}+`;

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-barlow',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://trail-aoqh.vercel.app'),
  title: {
    template: '%s | Trail Explorer',
    default: `Trail Explorer \u2013 Discover India & Nepal's Greatest Trails`,
  },
  description: `Explore ${TRAIL_COUNT_BADGE} real hiking trails across India and Nepal. Free maps, elevation profiles, weather forecasts, and detailed route guides.`,
  manifest: '/manifest.json',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `Trail Explorer \u2013 Discover India & Nepal's Greatest Trails`,
    description: `Explore ${TRAIL_COUNT_BADGE} real hiking trails across India and Nepal. Free maps, elevation profiles, weather forecasts, and detailed route guides.`,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://trail-aoqh.vercel.app',
    type: 'website',
    locale: 'en_IN',
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trail Explorer',
    description: "Discover India & Nepal's greatest hiking trails.",
    images: ['/og.png'],
  },
  other: {
    'theme-color': '#1a4731',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1a4731',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${barlowCondensed.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1a4731" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <ThemeProvider>
          <ToastProvider>
            <Navbar />
            <main className="flex-1 min-h-0 flex flex-col">{children}</main>
            <Footer />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
