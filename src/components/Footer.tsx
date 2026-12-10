import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { site } from '@/data/site';
import { BrandLogo } from './BrandLogo';
import { SocialIcon } from './PlatformIcons';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" className="site-footer__logo-link">
              <BrandLogo size="md" />
              <span className="sr-only">Kalakriti Talks</span>
            </Link>
            <p className="site-footer__launch-note">
              <Link href="/coming-soon" className="site-footer__teaser-link">
                Upcoming Season Preview
              </Link>
            </p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Quick Links</h2>
            <ul className="site-footer__list">
              {site.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Categories</h2>
            <ul className="site-footer__list">
              {site.categories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/episodes?category=${encodeURIComponent(cat)}`}
                    className="site-footer__link"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Contact Us</h2>
            <ul className="site-footer__contact">
              <li>
                <a href={`mailto:${site.contact.email}`} className="site-footer__contact-link">
                  <Mail size={15} aria-hidden="true" />
                  <span>{site.contact.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${site.contact.phone.replace(/\s+/g, '')}`} className="site-footer__contact-link">
                  <Phone size={15} aria-hidden="true" />
                  <span>{site.contact.phone}</span>
                </a>
              </li>
              <li className="site-footer__contact-item">
                <MapPin size={15} aria-hidden="true" />
                <span>{site.contact.location}</span>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Follow Us</h2>
            <div className="site-footer__socials">
              {site.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Kalakriti Talks on ${s.label}`}
                  className="social-circle social-circle--dark"
                >
                  <SocialIcon id={s.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
