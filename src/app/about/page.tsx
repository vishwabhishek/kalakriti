import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PillarIcon } from '@/components/PlatformIcons';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn the story behind Kalakriti Talks, our studio mission, and the four pillars guiding every conversation.',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="about-page-title">
        <div className="container">
          <p className="page-hero__eyebrow" data-intro>
            About Kalakriti Talks
          </p>
          <h1 id="about-page-title" className="page-hero__title" data-split="lines" data-intro>
            Where Minds Meet for Real Conversations.
          </h1>
          <p className="page-hero__subtitle" data-reveal="up" data-intro>
            {site.about.description}
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container cards-grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
          <div style={{ display: 'grid', gap: '1.1rem' }} data-reveal="up">
            <h2 className="section-heading">Why We Started the Studio</h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="surface-card__copy">
              Great ideas rarely fit inside a fleeting fifteen-second clip. Kalakriti Talks was born
              from a desire to sit down with founders, independent creators, coaches, and everyday
              changemakers across India and hear the full arc behind their craft.
            </p>
            <p className="surface-card__copy">
              Every episode explores the turning points, difficult mornings, daily habits, and honest
              lessons that shape meaningful work. Whether you are building your first venture or
              refining your creative voice, there is a seat at this table for you.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.5rem' }}>
              <Link href="/episodes" className="btn-solid-blue">
                <span>Browse All Episodes</span>
              </Link>
              <Link
                href="/coming-soon"
                className="btn-solid-white"
                style={{ border: '1px solid var(--c-line-dark)', boxShadow: 'none' }}
              >
                <span>Season Preview</span>
              </Link>
            </div>
          </div>

          <div
            data-reveal="clip"
            style={{
              borderRadius: '16px',
              overflow: 'clip',
              boxShadow: '0 20px 50px rgba(1, 34, 107, 0.16)',
            }}
          >
            <Image
              src={site.hero.studioImage}
              alt={site.hero.studioImageAlt}
              width={1600}
              height={900}
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" aria-labelledby="pillars-heading">
        <div className="container">
          <div style={{ maxWidth: '520px', marginBottom: '2rem' }}>
            <h2 id="pillars-heading" className="section-heading">
              Our Four Studio Pillars
            </h2>
            <div className="section-rule" aria-hidden="true" />
          </div>
          <div className="about-band__cards">
            {site.about.pillars.map((pillar) => (
              <article key={pillar.id} className="pillar-card" style={{ background: '#ffffff' }}>
                <div className="pillar-card__icon" aria-hidden="true">
                  <PillarIcon id={pillar.id} />
                </div>
                <h3 className="pillar-card__title">{pillar.title}</h3>
                <p className="pillar-card__desc">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
