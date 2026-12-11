import type { Metadata, Viewport } from 'next';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Motion } from '@/components/Motion';
import { PlayerProvider } from '@/components/PlayerContext';
import { StudioPlayer } from '@/components/StudioPlayer';
import { site } from '@/data/site';
import { display, mono } from './fonts';
import './tokens.css';
import '@/engine/engine.css';
import './globals.css';

export const viewport: Viewport = {
  colorScheme: 'only light',
  themeColor: '#0038af',
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ['/og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: ['/og.png'],
  },
};

const flagsScript = `document.documentElement.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'PodcastSeries',
  name: site.name,
  description: site.description,
  url: site.url,
  email: `mailto:${site.contact.email}`,
  inLanguage: 'en',
  publisher: {
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    location: site.contact.location,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: flagsScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <div id="curtain" aria-hidden="true">
          <div className="curtain__panel" />
        </div>

        <div id="cursor" aria-hidden="true">
          <span data-cursor-label />
        </div>

        <PlayerProvider>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <StudioPlayer />
        </PlayerProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <Motion />
      </body>
    </html>
  );
}
