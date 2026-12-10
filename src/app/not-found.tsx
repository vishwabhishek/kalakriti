import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroWaveform } from '@/components/HeroWaveform';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested Kalakriti Talks page could not be found on this channel.',
};

export default function NotFound() {
  return (
    <section
      className="page-hero"
      style={{ minHeight: '72svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'clip' }}
    >
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.45 }} aria-hidden="true">
        <HeroWaveform />
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <p className="page-hero__eyebrow">Error 404 · Studio Frequency</p>
        <h1 className="page-hero__title">Signal Not Found on This Channel.</h1>
        <p className="page-hero__subtitle">
          The page you are looking for has moved or is no longer on air. Use the buttons below to head back to the studio or browse our latest episodes.
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
          <Link href="/" className="btn-solid-white">
            <span>Return Home</span>
          </Link>
          <Link href="/episodes" className="btn-outline-light">
            <span>Browse Episodes</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
