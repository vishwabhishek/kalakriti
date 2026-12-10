'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { type Episode } from '@/data/site';
import { usePlayer } from './PlayerContext';

export function EpisodesCarousel({ items }: { items: Episode[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [announcement, setAnnouncement] = useState('');
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastAnnounced = useRef(0);

  const { currentEpisode, isPlaying, playEpisode } = usePlayer();

  const updateScrollState = useCallback((announceChange: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    if (!children.length) return;

    const scrollLeft = track.scrollLeft;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanPrev(scrollLeft > 12);
    setCanNext(scrollLeft < maxScroll - 12);

    let closestIdx = 0;
    let minDiff = Infinity;
    children.forEach((child, idx) => {
      const diff = Math.abs(child.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
    if (announceChange && closestIdx !== lastAnnounced.current) {
      lastAnnounced.current = closestIdx;
      const ep = items[closestIdx];
      if (ep) {
        setAnnouncement(`Episode ${closestIdx + 1} of ${items.length}: ${ep.title}`);
      }
    }
  }, [items]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updateScrollState(false));

      if (!('onscrollend' in Window.prototype)) {
        if (settleTimer.current) clearTimeout(settleTimer.current);
        settleTimer.current = setTimeout(() => updateScrollState(true), 140);
      }
    };

    const onScrollEnd = () => updateScrollState(true);

    updateScrollState(false);
    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('scrollend', onScrollEnd, { passive: true });
    window.addEventListener('resize', onScrollEnd, { passive: true });

    return () => {
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('resize', onScrollEnd);
      if (rafId) cancelAnimationFrame(rafId);
      if (settleTimer.current) clearTimeout(settleTimer.current);
    };
  }, [updateScrollState]);

  const scrollToSlide = (targetIdx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = Math.max(0, Math.min(targetIdx, items.length - 1));
    const child = track.children[bounded] as HTMLElement | undefined;
    if (!child) return;

    const delta = child.offsetLeft - track.scrollLeft;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: delta,
      behavior: reduced ? 'auto' : 'smooth',
    });
    setActiveIndex(bounded);
  };

  const handleStep = (dir: -1 | 1) => {
    if (dir === 1 && !canNext) {
      scrollToSlide(0);
      return;
    }
    if (dir === -1 && !canPrev) {
      scrollToSlide(Math.max(0, items.length - 3));
      return;
    }
    scrollToSlide(activeIndex + dir);
  };

  return (
    <div
      className="episodes-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Episodes"
    >
      <div className="episodes-carousel__stage">
        <div
          ref={trackRef}
          className="episodes-carousel__track"
          tabIndex={0}
          role="group"
          aria-label="Episode slides"
        >
          {items.map((ep, idx) => {
            const active = currentEpisode?.slug === ep.slug && isPlaying;
            return (
              <article
                key={ep.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${items.length}`}
                className="episode-card"
              >
                <div className="episode-card__media">
                  <Image
                    src={ep.image}
                    alt={ep.imageAlt}
                    width={960}
                    height={540}
                    sizes="(max-width: 767px) 86vw, (max-width: 1080px) 44vw, 310px"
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
                  <h3 className="episode-card__title">
                    <Link href={`/episodes/${ep.slug}`} className="episode-card__link">
                      {ep.title}
                    </Link>
                  </h3>
                  <p className="episode-card__excerpt">{ep.summary}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="episodes-carousel__arrows">
          <button
            type="button"
            className={`carousel-arrow carousel-arrow--prev ${canPrev ? '' : 'is-edge'}`}
            onClick={() => handleStep(-1)}
            aria-label="Previous featured episode"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`carousel-arrow carousel-arrow--next ${canNext ? '' : 'is-edge'}`}
            onClick={() => handleStep(1)}
            aria-label="Next featured episode"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      <nav className="episodes-carousel__dots" aria-label="Choose featured episode">
        {items.map((ep, idx) => (
          <button
            key={ep.slug}
            type="button"
            className="episodes-carousel__dot"
            aria-label={`Jump to ${ep.number}: ${ep.title}`}
            aria-current={activeIndex === idx ? 'true' : undefined}
            onClick={() => scrollToSlide(idx)}
          />
        ))}
      </nav>
    </div>
  );
}
