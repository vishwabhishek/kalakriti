'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Play, Pause, X } from 'lucide-react';
import { episodes, site } from '@/data/site';
import { BrandLogo } from './BrandLogo';
import { usePlayer } from './PlayerContext';

export function Header() {
  const pathname = usePathname();
  const { currentEpisode, isPlaying, playEpisode } = usePlayer();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  const isHeroPage = pathname === '/' || pathname === '/coming-soon';

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleListenNow = () => {
    playEpisode(currentEpisode ?? episodes[0]);
  };

  return (
    <header className={`site-header ${isHeroPage ? 'site-header--hero' : 'site-header--solid'}`}>
      <div className="container site-header__inner">
        <Link href="/" className="site-header__logo">
          <BrandLogo size="sm" />
          <span className="sr-only">Kalakriti Talks</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {site.navLinks.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="site-nav__link"
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="btn-listen-nav"
            onClick={handleListenNow}
            aria-label={isPlaying ? 'Pause current podcast episode' : 'Listen Now to Kalakriti Talks'}
          >
            <span>{isPlaying ? 'Now Playing' : 'Listen Now'}</span>
            <span className="btn-listen-nav__icon" aria-hidden="true">
              {isPlaying ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
            </span>
          </button>

          <button
            type="button"
            className="site-header__burger"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile Navigation" className="mobile-drawer__nav">
          <ul>
            {site.navLinks.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="mobile-drawer__link"
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpenForPath(null)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/coming-soon"
                className="mobile-drawer__link"
                aria-current={pathname === '/coming-soon' ? 'page' : undefined}
                onClick={() => setOpenForPath(null)}
              >
                Launch Teaser
              </Link>
            </li>
          </ul>
          <button
            type="button"
            className="btn-solid-white mobile-drawer__cta"
            onClick={() => {
              setOpenForPath(null);
              handleListenNow();
            }}
          >
            <span className="btn-play-badge" aria-hidden="true">
              <Play size={13} fill="currentColor" />
            </span>
            <span>Listen Now</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
