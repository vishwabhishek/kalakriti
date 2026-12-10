import type { Metadata } from 'next';
import { EpisodesCatalog } from '@/components/EpisodesCatalog';
import { HeroWaveform } from '@/components/HeroWaveform';

export const metadata: Metadata = {
  title: 'Episodes',
  description:
    'Explore all Kalakriti Talks podcast episodes covering entrepreneurship, mindset, personal growth, creativity, and life stories.',
};

export default function EpisodesPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="episodes-page-title" style={{ position: 'relative', overflow: 'clip' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.4 }} aria-hidden="true">
          <HeroWaveform />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <p className="page-hero__eyebrow" data-intro>
            Podcast Library
          </p>
          <h1 id="episodes-page-title" className="page-hero__title" data-split="lines" data-intro>
            Every Conversation on Air.
          </h1>
          <p className="page-hero__subtitle" data-reveal="up" data-intro>
            Real stories. Raw conversations. Timeless lessons. Press play on any episode to listen directly in the studio console.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <EpisodesCatalog />
        </div>
      </section>
    </>
  );
}
