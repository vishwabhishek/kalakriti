'use client';

import React, { useId, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

type NewsletterFormProps = {
  placeholder: string;
  ctaLabel: string;
  variant?: 'light' | 'dark';
  labelText?: string;
};

export function NewsletterForm({
  placeholder,
  ctaLabel,
  variant = 'light',
  labelText = 'Email address',
}: NewsletterFormProps) {
  const inputId = useId();
  const errorId = useId();
  const statusId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const validateValue = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Enter an email address in the format name@example.com.';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const err = validateValue(email);
    setErrorMsg(err);
    if (err) {
      inputRef.current?.focus();
      return;
    }
    setSubmitted(true);
  };

  const handleBlur = () => {
    if (!email.trim() && !touched) return;
    setTouched(true);
    setErrorMsg(validateValue(email));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    if (submitted) setSubmitted(false);
    if (touched) {
      setErrorMsg(validateValue(val));
    }
  };

  const showError = touched && Boolean(errorMsg);

  return (
    <div className={`newsletter-form newsletter-form--${variant}`}>
      {submitted ? (
        <div className="newsletter-form__success" role="status" aria-live="polite" id={statusId}>
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>Subscribed! We will notify you at {email.trim()} when new episodes drop.</span>
          <button
            type="button"
            className="newsletter-form__reset"
            onClick={() => {
              setSubmitted(false);
              setEmail('');
              setTouched(false);
              setErrorMsg('');
            }}
          >
            Add another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="newsletter-form__form">
          <label htmlFor={inputId} className="sr-only">
            {labelText}
          </label>
          <div className="newsletter-form__row">
            <input
              ref={inputRef}
              id={inputId}
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-label={labelText}
              value={email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={placeholder}
              aria-invalid={showError ? 'true' : undefined}
              aria-describedby={showError ? errorId : undefined}
              className={`newsletter-form__input ${showError ? 'is-invalid' : ''}`}
            />
            <button type="submit" className="newsletter-form__submit">
              {ctaLabel}
            </button>
          </div>
          {showError && (
            <p id={errorId} className="newsletter-form__error" role="alert">
              {errorMsg}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
