'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { episodes, site } from '@/data/site';
import { usePlayer } from './PlayerContext';

const ALL_FILTERS = ['All', ...site.categories] as const;

const emptySubscribe = () => () => {};
function getCategoryFromUrl() {
  const param = new URLSearchParams(window.location.search).get('category');
  return param && ALL_FILTERS.includes(param as (typeof ALL_FILTERS)[number]) ? param : 'All';
}

export function EpisodesCatalog() {
  const urlCategory = useSyncExternalStore(emptySubscribe, getCategoryFromUrl, () => 'All');
  const [userCategory, setUserCategory] = useState<string | null>(null);
  const selectedCategory = userCategory ?? urlCategory;
  const setSelectedCategory = (cat: string) => setUserCategory(cat);
  const [query, setQuery] = useState('');
  const { currentEpisode, isPlaying, playEpisode } = usePlayer();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return episodes.filter((ep) => {
      const catOk = selectedCategory === 'All' || ep.category === selectedCategory;
      const queryOk =
        !q ||
        ep.title.toLowerCase().includes(q) ||
        ep.summary.toLowerCase().includes(q) ||
        ep.guest.name.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [query, selectedCategory]);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div
          className="filter-pills"
          role="group"
          aria-label="Filter episodes by category"
          style={{ marginBottom: 0 }}
        >
          {ALL_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ flex: '1 1 260px', maxWidth: '320px' }}>
          <label htmlFor="episode-search" className="sr-only">
            Search episodes or guests
          </label>
          <input
            id="episode-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search episodes or guests"
            style={{
              minHeight: '42px',
              padding: '0.5rem 0.95rem',
              borderRadius: '8px',
              border: '1px solid rgba(0, 68, 196, 0.24)',
              width: '100%',
            }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card">
          <p className="surface-card__title">No matching episodes found</p>
          <p className="surface-card__copy">
            Try clearing your search or switching back to All categories.
          </p>
        </div>
      ) : (
        <div className="episodes-grid">
          {filtered.map((ep, idx) => {
            const active = currentEpisode?.slug === ep.slug && isPlaying;
            return (
              <article key={ep.slug} className="episode-card">
                <div className="episode-card__media">
                  <Image
                    src={ep.image}
                    alt={ep.imageAlt}
                    width={960}
                    height={540}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 380px"
                    className="episode-card__img"
                  />
                  <div className="episode-card__scrim" aria-hidden="true" />
                  <button
                    type="button"
                    className={`episode-card__play ${active ? 'is-playing' : ''}`}
                    onClick={() => playEpisode(ep)}
                    aria-label={`${active ? 'Pause' : 'Play'} ${ep.number}: ${ep.title}`}
                  >
                    {active ? (
                      <Pause size={20} fill="currentColor" aria-hidden="true" />
                    ) : (
                      <Play size={20} fill="currentColor" style={{ marginLeft: 2 }} aria-hidden="true" />
                    )}
                  </button>
                  <span className="episode-card__badge">{ep.number}</span>
                  <span className="episode-card__duration">{ep.duration}</span>
                </div>

                <div className="episode-card__body">
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--c-blue-700)' }}>
                    {ep.category} · {ep.guest.name}
                  </span>
                  <h2 className="episode-card__title">
                    <Link href={`/episodes/${ep.slug}`} className="episode-card__link">
                      {ep.title}
                    </Link>
                  </h2>
                  <p className="episode-card__excerpt">{ep.summary}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
