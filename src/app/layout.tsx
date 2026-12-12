import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { AttributionCapture } from '@/components/AttributionCapture';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { sans, serif } from '@/lib/fonts';
import { personJsonLd, websiteJsonLd } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `Avian Singh: ${SITE.promise}`, template: '%s | Avian Singh' },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: 'Avian Singh', url: SITE.url }],
  creator: 'Avian Singh',
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/writing/feed.xml', title: 'Avian Singh: writing' }] } },
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_CA', url: '/' },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#0c0c0b', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
        <AttributionCapture />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
