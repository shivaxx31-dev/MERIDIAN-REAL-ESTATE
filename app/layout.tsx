import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import SiteShell from '@/components/SiteShell';
import { HERO_POSTER_PATH } from '@/lib/real-estate-data';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0B0D',
};

export const metadata: Metadata = {
  title: 'Meridian® — Architectural Real Estate',
  description:
    "Meridian — Architectural real estate brokerage and A.R.I.A., Meridian's Architectural Residence Intelligence Agent.",
  openGraph: {
    title: 'Meridian® — Architectural Real Estate',
    description:
      "Meridian — Architectural real estate brokerage and A.R.I.A., Meridian's Architectural Residence Intelligence Agent.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meridian® — Architectural Real Estate',
    description:
      "Meridian — Architectural real estate brokerage and A.R.I.A., Meridian's Architectural Residence Intelligence Agent.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="dns-prefetch" href="https://db.onlinewebfonts.com" />
        <link
          rel="preconnect"
          href="https://db.onlinewebfonts.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="image"
          href={HERO_POSTER_PATH}
          fetchPriority="high"
        />
        <link
          rel="stylesheet"
          href="https://db.onlinewebfonts.com/c/5ac3fe7c6abd2f62067f266d89671492?family=HelveticaNowDisplay-Medium"
        />
        <link
          rel="stylesheet"
          href="https://db.onlinewebfonts.com/c/1aa3377e489837a26d019bba501e779d?family=HelveticaNowDisplayW01-Rg"
        />
      </head>
      <body
        className="antialiased bg-white text-black overflow-x-clip"
        suppressHydrationWarning
      >
        <Script src="/extension-guard.js" strategy="beforeInteractive" />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
