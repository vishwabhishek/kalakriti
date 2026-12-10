import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { episodes, site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Topics',
  description:
    'Browse Kalakriti Talks conversations by topic: Entrepreneurship, Personal Growth, Mindset, Creativity, and Life Stories.',
};

const TOPIC_SUMMARIES: Record<(typeof site.categories)[number], string> = {
  Entrepreneurship:
    'Inside the early decisions, customer breakthroughs, and quiet resilience of builders starting from scratch.',
  'Personal Growth':
    'Practical frameworks for navigating career transitions, preventing burnout, and compounding self-awareness.',
  Mindset:
    'Daily mental models, habit design, and long-term thinking that separate reaction from intentional work.',
  Creativity:
    'How writers, designers, filmmakers, and brand leaders cultivate taste and ship honest work.',
  'Life Stories':
    'Unfiltered human journeys shaped by family, small towns, unexpected detours, and enduring purpose.',
};

export default function TopicsPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="topics-title">
        <div className="container">
          <p className="page-hero__eyebrow" data-intro>
            Explore by Theme
          </p>
          <h1 id="topics-title" className="page-hero__title" data-split="lines" data-intro>
            Topics That Spark Change.
          </h1>
          <p className="page-hero__subtitle" data-reveal="up" data-intro>
            Five core pillars shaping every conversation across Kalakriti Talks.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container cards-grid-2">
          {site.categories.map((category) => {
            const matches = episodes.filter((ep) => ep.category === category);
            return (
              <article key={category} className="surface-card" data-reveal="up">
                <span className="surface-card__tag">
                  {matches.length} {matches.length === 1 ? 'Episode' : 'Episodes'}
                </span>
                <h2 className="surface-card__title">{category}</h2>
                <p className="surface-card__copy">{TOPIC_SUMMARIES[category]}</p>

                <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.45rem', marginTop: '0.35rem' }}>
                  {matches.map((ep) => (
                    <li key={ep.slug}>
                      <Link
                        href={`/episodes/${ep.slug}`}
                        style={{
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          color: 'var(--c-blue-700)',
                          textDecoration: 'underline',
                          textUnderlineOffset: '3px',
                        }}
                      >
                        {ep.number}: {ep.title}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/episodes?category=${encodeURIComponent(category)}`}
                  className="btn-solid-blue"
                  style={{ width: 'fit-content', marginTop: '0.5rem', gap: '0.4rem' }}
                >
                  <span>Listen to {category}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
