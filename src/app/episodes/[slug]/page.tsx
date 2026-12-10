import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { EpisodePlayButton } from '@/components/EpisodePlayButton';
import { episodes } from '@/data/site';

export function generateStaticParams() {
  return episodes.map((ep) => ({ slug: ep.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ep = episodes.find((x) => x.slug === slug);
  if (!ep) return {};
  return {
    title: `${ep.number}: ${ep.title}`,
    description: `${ep.summary} Featuring ${ep.guest.name} (${ep.guest.role}).`,
  };
}

export default async function EpisodeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = episodes.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();

  const ep = episodes[idx];
  const nextEp = episodes[(idx + 1) % episodes.length];

  return (
    <>
      <section className="page-hero" aria-labelledby="episode-title">
        <div className="container">
          <Link
            href="/episodes"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: '#b7d2ff',
              fontSize: '0.875rem',
              fontWeight: 600,
              marginBottom: '1.25rem',
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to All Episodes</span>
          </Link>

          <div
            className="cards-grid-2"
            style={{ alignItems: 'center', gap: 'clamp(1.75rem, 4vw, 3.5rem)' }}
          >
            <div>
              <p className="page-hero__eyebrow">
                {ep.number} · {ep.category} · {ep.publishedAt}
              </p>
              <h1 id="episode-title" className="page-hero__title" data-split="lines" data-intro>
                {ep.title}
              </h1>
              <p className="page-hero__subtitle">{ep.summary}</p>

              <div
                style={{
                  marginTop: '1.75rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <EpisodePlayButton episode={ep} />
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontFamily: 'var(--f-mono)',
                    fontSize: '0.875rem',
                    color: '#d6e4ff',
                  }}
                >
                  <Clock size={16} aria-hidden="true" />
                  <span>{ep.duration}</span>
                </span>
              </div>
            </div>

            <div
              style={{
                borderRadius: '14px',
                overflow: 'clip',
                boxShadow: '0 22px 54px rgba(1, 16, 62, 0.42)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
              }}
            >
              <Image
                src={ep.image}
                alt={ep.imageAlt}
                width={960}
                height={540}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 900px) 100vw, 48vw"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container cards-grid-2" style={{ gap: '2.5rem' }}>
          <div style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
            <div>
              <h2 className="section-heading">Key Takeaways</h2>
              <div className="section-rule" aria-hidden="true" />
              <ul style={{ display: 'grid', gap: '0.75rem', paddingLeft: '1.25rem', color: 'var(--c-fg)' }}>
                {ep.keyTakeaways.map((point) => (
                  <li key={point} style={{ lineHeight: 1.6 }}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card">
              <span className="surface-card__tag">Featured Guest</span>
              <h3 className="surface-card__title">{ep.guest.name}</h3>
              <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--c-blue-700)' }}>
                {ep.guest.role}
              </p>
              <p className="surface-card__copy">{ep.guest.bio}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
            <div>
              <h2 className="section-heading">Episode Chapters</h2>
              <div className="section-rule" aria-hidden="true" />
              <div style={{ display: 'grid', gap: '0.7rem' }}>
                {ep.chapters.map((ch) => (
                  <div
                    key={ch.time}
                    className="surface-card"
                    style={{
                      padding: '1rem 1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--f-mono)',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        color: 'var(--c-blue-700)',
                      }}
                    >
                      {ch.time}
                    </span>
                    <span style={{ fontWeight: 600, color: 'var(--c-fg)' }}>{ch.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card" style={{ background: 'var(--c-tint)' }}>
              <span className="surface-card__tag">Up Next</span>
              <h3 className="surface-card__title">
                {nextEp.number}: {nextEp.title}
              </h3>
              <p className="surface-card__copy">{nextEp.summary}</p>
              <Link
                href={`/episodes/${nextEp.slug}`}
                className="btn-solid-blue"
                style={{ width: 'fit-content', gap: '0.45rem' }}
              >
                <span>Open Next Episode</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
