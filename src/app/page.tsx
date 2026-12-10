import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ComingSoonView } from '@/components/ComingSoonView';
import { EpisodesCarousel } from '@/components/EpisodesCarousel';
import { HeroListenButton } from '@/components/HeroPlayButton';
import { HeroWaveform } from '@/components/HeroWaveform';
import { NewsletterForm } from '@/components/NewsletterForm';
import { PillarIcon, PlatformLogo, SocialIcon } from '@/components/PlatformIcons';
import { PlatformsModalTrigger } from '@/components/PlatformsModal';
import { episodes, site } from '@/data/site';

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
};

export default function HomePage() {
  if (site.comingSoonMode) {
    return <ComingSoonView />;
  }

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__backdrop" aria-hidden="true">
          <Image
            src={site.hero.studioImage}
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="hero__studio-img"
          />
          <div className="hero__gradient-mask" />
          <HeroWaveform />
        </div>

        <div className="container hero__inner">
          <div className="hero__copy">
            <h1 id="hero-heading" className="hero__title" data-split="lines" data-intro>
              {site.hero.titleLine1}
              <br />
              {site.hero.titleLine2}
            </h1>
            <div className="hero__rule" data-reveal="fade" data-intro aria-hidden="true" />
            <p className="hero__subtitle" data-reveal="up" data-intro>
              {site.hero.description}
            </p>

            <div className="hero__actions" data-reveal="up" data-intro>
              <HeroListenButton label={site.hero.primaryCta} />
              <Link href="/episodes" className="btn-outline-light">
                {site.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="hero__mobile-visual">
            <Image
              src={site.hero.studioImage}
              alt={site.hero.studioImageAlt}
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 960px) 100vw, 50vw"
              className="hero__mobile-img"
            />
          </div>
        </div>
      </section>

      {/* 2. ABOUT KALAKRITI TALKS */}
      <section className="about-band" aria-labelledby="about-heading">
        <div className="container about-band__grid">
          <div className="about-band__intro" data-reveal="up">
            <h2 id="about-heading" className="section-heading">
              {site.about.headingLine1}
              <br />
              {site.about.headingLine2}
            </h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="section-copy">{site.about.description}</p>
            <Link href="/about" className="btn-solid-blue">
              <span>{site.about.cta}</span>
            </Link>
          </div>

          <div className="about-band__cards">
            {site.about.pillars.map((pillar, index) => (
              <article
                key={pillar.id}
                className="pillar-card"
                data-reveal="up"
                data-delay={(index * 0.06).toFixed(2)}
              >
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

      {/* 3. FEATURED EPISODES */}
      <section className="featured-band" aria-labelledby="featured-heading">
        <div className="container featured-band__grid">
          <div className="featured-band__intro" data-reveal="up">
            <h2 id="featured-heading" className="section-heading">
              {site.featured.headingLine1}
              <br />
              {site.featured.headingLine2}
            </h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="section-copy">{site.featured.description}</p>
            <Link href="/episodes" className="btn-solid-blue">
              <span>{site.featured.cta}</span>
            </Link>
          </div>

          <div className="featured-band__carousel">
            <EpisodesCarousel items={episodes} />
          </div>
        </div>
      </section>

      {/* 4. LISTEN EVERYWHERE */}
      <section className="platforms-band" aria-labelledby="platforms-heading">
        <div className="container">
          <div className="platforms-band__top">
            <div className="platforms-band__intro" data-reveal="up">
              <h2 id="platforms-heading" className="section-heading section-heading--white">
                {site.listenEverywhere.headingLine1}
                <br />
                {site.listenEverywhere.headingLine2}
              </h2>
              <div className="section-rule section-rule--white" aria-hidden="true" />
              <p className="section-copy section-copy--white">{site.listenEverywhere.description}</p>
            </div>

            <div className="platforms-band__grid" data-reveal="up">
              {site.listenEverywhere.primaryPlatforms.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="platform-tile"
                >
                  <PlatformLogo id={platform.id} />
                  <span className="platform-tile__name">{platform.name}</span>
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ))}
            </div>
          </div>

          <div className="platforms-band__footer" data-reveal="fade">
            <PlatformsModalTrigger />
          </div>
        </div>
      </section>

      {/* 5. STAY CONNECTED */}
      <section className="newsletter-band" aria-labelledby="newsletter-heading">
        <div className="container newsletter-band__grid">
          <div className="newsletter-band__intro">
            <h2 id="newsletter-heading" className="newsletter-band__title">
              {site.newsletter.heading}
            </h2>
            <p className="newsletter-band__desc">{site.newsletter.description}</p>
          </div>

          <div className="newsletter-band__form">
            <NewsletterForm
              variant="light"
              placeholder={site.newsletter.placeholder}
              ctaLabel={site.newsletter.cta}
              labelText="Subscribe with your email address"
            />
          </div>

          <div className="newsletter-band__socials">
            {site.socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Kalakriti Talks on ${s.label}`}
                className="social-circle social-circle--light"
              >
                <SocialIcon id={s.id} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
