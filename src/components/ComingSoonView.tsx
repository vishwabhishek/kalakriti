import React from 'react';
import Image from 'next/image';
import { Bell } from 'lucide-react';
import { site } from '@/data/site';
import { HeroWaveform } from './HeroWaveform';
import { NewsletterForm } from './NewsletterForm';
import { PillarIcon, SocialIcon } from './PlatformIcons';

export function ComingSoonView() {
  return (
    <section className="coming-soon" aria-labelledby="coming-soon-heading">
      {/* Studio artwork backdrop matching desktop & mobile Coming Soon mockups */}
      <div className="coming-soon__bg" aria-hidden="true">
        <Image
          src={site.hero.studioImage}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="coming-soon__bg-img"
        />
        <HeroWaveform />
      </div>

      <div className="container coming-soon__inner">
        <div className="coming-soon__grid">
          <div className="coming-soon__copy">
            <h1 id="coming-soon-heading" className="coming-soon__display" data-intro>
              <span className="coming-soon__top">{site.comingSoon.titleTop}</span>
              <span className="coming-soon__bottom">{site.comingSoon.titleBottom}</span>
            </h1>

            <div className="coming-soon__tagline-row" data-reveal="fade" data-intro>
              <span className="coming-soon__rule" aria-hidden="true" />
              <p className="coming-soon__tagline">{site.comingSoon.tagline}</p>
              <span className="coming-soon__rule" aria-hidden="true" />
            </div>

            <p className="coming-soon__accent" data-reveal="up" data-intro>
              {site.comingSoon.accent}
            </p>

            <p className="coming-soon__desc" data-reveal="up" data-intro>
              {site.comingSoon.description}
            </p>

            <div className="coming-soon__notify-card" data-reveal="up" data-intro>
              <div className="coming-soon__notify-head">
                <span className="coming-soon__bell" aria-hidden="true">
                  <Bell size={18} fill="currentColor" />
                </span>
                <div>
                  <p className="coming-soon__notify-title">{site.comingSoon.notifyHeading}</p>
                  <p className="coming-soon__notify-sub">{site.comingSoon.notifySub}</p>
                </div>
              </div>
              <NewsletterForm
                variant="dark"
                placeholder={site.comingSoon.notifyPlaceholder}
                ctaLabel={site.comingSoon.notifyCta}
                labelText="Email address for launch notification"
              />
            </div>
          </div>

          <div className="coming-soon__stage-spacer">
            <Image
              src={site.hero.studioImage}
              alt={site.hero.studioImageAlt}
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 960px) 100vw, 55vw"
              className="coming-soon__mobile-art"
            />
          </div>
        </div>

        {/* Mobile portrait teaser badge matching WhatsApp Image 2026-12-08 at 6.55.33 PM (2).jpeg */}
        <div className="coming-soon__mobile-banner">
          <div className="coming-soon__pill">
            <span className="coming-soon__bell coming-soon__bell--sm" aria-hidden="true">
              <Bell size={14} fill="currentColor" />
            </span>
            <span>{site.comingSoon.mobilePill}</span>
          </div>
          <div className="coming-soon__follow">
            <span>{site.comingSoon.mobileFollowLabel}</span>
            <div className="coming-soon__socials">
              {site.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Kalakriti Talks on ${s.label}`}
                  className="coming-soon__social-btn"
                >
                  <SocialIcon id={s.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 4-pillar horizontal feature bar */}
        <div className="coming-soon__pillars" data-reveal="up">
          {site.about.pillars.map((pillar) => (
            <div key={pillar.id} className="coming-soon__pillar">
              <span className="coming-soon__pillar-icon" aria-hidden="true">
                <PillarIcon id={pillar.id} />
              </span>
              <div>
                <h2 className="coming-soon__pillar-title">{pillar.title}</h2>
                <p className="coming-soon__pillar-desc">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
