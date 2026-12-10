import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Kalakriti Talks for guest pitches, collaborations, sponsorships, or listener feedback.',
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="contact-title">
        <div className="container">
          <p className="page-hero__eyebrow" data-intro>
            Connect With Us
          </p>
          <h1 id="contact-title" className="page-hero__title" data-split="lines" data-intro>
            Start a Conversation.
          </h1>
          <p className="page-hero__subtitle" data-reveal="up" data-intro>
            Reach out to pitch a guest, collaborate with the studio, or share what an episode sparked for you.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container cards-grid-2" style={{ gap: '3rem', alignItems: 'start' }}>
          <div>
            <h2 className="section-heading">Send a Note</h2>
            <div className="section-rule" aria-hidden="true" />
            <ContactForm />
          </div>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="surface-card">
              <span className="surface-card__tag">Studio Desk</span>
              <h3 className="surface-card__title">Direct Contact Details</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.85rem', marginTop: '0.35rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <Mail size={18} color="var(--c-blue-700)" aria-hidden="true" />
                  <a href={`mailto:${site.contact.email}`} style={{ fontWeight: 600 }}>
                    {site.contact.email}
                  </a>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <Phone size={18} color="var(--c-blue-700)" aria-hidden="true" />
                  <a href={`tel:${site.contact.phone.replace(/\s+/g, '')}`} style={{ fontWeight: 600 }}>
                    {site.contact.phone}
                  </a>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <MapPin size={18} color="var(--c-blue-700)" aria-hidden="true" />
                  <span style={{ fontWeight: 600 }}>{site.contact.location}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
