import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { episodes } from '@/data/site';

export const metadata: Metadata = {
  title: 'Guests',
  description:
    'Meet the founders, creators, authors, and changemakers featured on Kalakriti Talks.',
};

export default function GuestsPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="guests-title">
        <div className="container">
          <p className="page-hero__eyebrow" data-intro>
            Voices on the Mic
          </p>
          <h1 id="guests-title" className="page-hero__title" data-split="lines" data-intro>
            Thinkers, Creators &amp; Changemakers.
          </h1>
          <p className="page-hero__subtitle" data-reveal="up" data-intro>
            Every episode invites a distinct perspective into the studio. Explore our guests or pitch a conversation.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container cards-grid-3">
          {episodes.map((ep) => (
            <article key={ep.slug} className="surface-card surface-card--white" data-reveal="up">
              <div style={{ borderRadius: '10px', overflow: 'clip', aspectRatio: '16 / 10' }}>
                <Image
                  src={ep.image}
                  alt={ep.imageAlt}
                  width={960}
                  height={540}
                  sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 380px"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <span className="surface-card__tag">{ep.category}</span>
              <h2 className="surface-card__title">{ep.guest.name}</h2>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--c-blue-700)' }}>
                {ep.guest.role}
              </p>
              <p className="surface-card__copy">{ep.guest.bio}</p>
              <Link
                href={`/episodes/${ep.slug}`}
                className="btn-solid-blue"
                style={{ width: 'fit-content', marginTop: '0.35rem' }}
              >
                <span>Hear {ep.number}</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="container" style={{ marginTop: '3rem' }}>
          <div
            className="surface-card"
            style={{
              background: 'var(--c-tint)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div>
              <h2 className="surface-card__title">Know an Inspiring Story Worth Sharing?</h2>
              <p className="surface-card__copy">
                Nominate yourself or a creator for an upcoming recording session.
              </p>
            </div>
            <Link href="/contact" className="btn-solid-blue">
              <span>Pitch a Guest</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
