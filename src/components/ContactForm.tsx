'use client';

import React, { useId, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export function ContactForm() {
  const nameId = useId();
  const emailId = useId();
  const topicId = useId();
  const messageId = useId();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="newsletter-form__success" role="status" aria-live="polite">
        <CheckCircle2 size={18} aria-hidden="true" />
        <span>Thank you for reaching out. Our studio team will reply within two business days.</span>
        <button
          type="button"
          className="newsletter-form__reset"
          onClick={() => setSent(false)}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="contact-field">
        <label htmlFor={nameId}>Your Name</label>
        <input id={nameId} name="name" type="text" required autoComplete="name" placeholder="Nilesh Sharma" />
      </div>

      <div className="contact-field">
        <label htmlFor={emailId}>Email Address</label>
        <input
          id={emailId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
        />
      </div>

      <div className="contact-field">
        <label htmlFor={topicId}>Inquiry Type</label>
        <select id={topicId} name="topic" defaultValue="Guest Pitch">
          <option value="Guest Pitch">Guest Pitch</option>
          <option value="Sponsorship & Partnerships">Sponsorship &amp; Partnerships</option>
          <option value="Listener Feedback">Listener Feedback</option>
          <option value="Media & Press">Media &amp; Press</option>
        </select>
      </div>

      <div className="contact-field">
        <label htmlFor={messageId}>Message</label>
        <textarea
          id={messageId}
          name="message"
          rows={4}
          required
          placeholder="Tell us about your story, idea, or collaboration..."
        />
      </div>

      <button type="submit" className="btn-solid-blue" style={{ width: 'fit-content' }}>
        <span>Send Message</span>
      </button>
    </form>
  );
}
