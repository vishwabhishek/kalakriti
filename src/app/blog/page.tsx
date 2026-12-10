import type { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts, episodes } from '@/data/site';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Show notes, essays, and distilled reflections from Kalakriti Talks conversations.',
};

export default function BlogPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="blog-title">
        <div className="container">
          <p className="page-hero__eyebrow" data-intro>
            Editorial &amp; Show Notes
          </p>
          <h1 id="blog-title" className="page-hero__title" data-split="lines" data-intro>
            Ideas Written Down.
          </h1>
          <p className="page-hero__subtitle" data-reveal="up" data-intro>
            Deep dives, behind-the-mic reflections, and actionable takeaways from recent episodes.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container cards-grid-3">
          {blogPosts.map((post) => {
            const linkedEp = episodes.find((e) => e.number === post.episodeRef);
            return (
              <article key={post.slug} className="surface-card" data-reveal="up">
                <span className="surface-card__tag">
                  {post.category} · {post.readTime}
                </span>
                <h2 className="surface-card__title">{post.title}</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--c-muted)' }}>{post.date}</p>
                <p className="surface-card__copy">{post.excerpt}</p>
                {post.body.map((para, i) => (
                  <p key={i} className="surface-card__copy" style={{ fontSize: '0.875rem' }}>
                    {para}
                  </p>
                ))}
                {linkedEp && (
                  <Link
                    href={`/episodes/${linkedEp.slug}`}
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      color: 'var(--c-blue-700)',
                      textDecoration: 'underline',
                      textUnderlineOffset: '3px',
                      marginTop: '0.4rem',
                    }}
                  >
                    Listen to {linkedEp.number}: {linkedEp.title}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
