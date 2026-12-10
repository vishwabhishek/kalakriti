'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Radio, X } from 'lucide-react';
import { site } from '@/data/site';

export function PlatformsModalTrigger() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [copied, setCopied] = useState(false);

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback for browsers lacking closedby="any" light dismiss
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
  }, []);

  const copyRss = async () => {
    try {
      await navigator.clipboard.writeText(`${site.url}/feed.xml`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button type="button" className="btn-solid-white btn-solid-white--centered" onClick={openModal}>
        <span>{site.listenEverywhere.cta}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="platforms-dialog"
      >
        <div className="platforms-dialog__header">
          <div>
            <p className="platforms-dialog__eyebrow">Subscribe &amp; Stream</p>
            <h3 id={titleId} className="platforms-dialog__title">
              Listen to Kalakriti Talks Everywhere
            </h3>
          </div>
          <button
            type="button"
            className="platforms-dialog__close"
            onClick={closeModal}
            aria-label="Close all platforms directory"
          >
            <X size={20} />
          </button>
        </div>

        <p className="platforms-dialog__intro">
          Follow the show on your preferred podcast app for automatic updates whenever a new episode goes live.
        </p>

        <div className="platforms-dialog__grid">
          {site.listenEverywhere.primaryPlatforms.map((p) => (
            <a
              key={p.id}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="platforms-dialog__item"
            >
              <div>
                <strong>{p.name}</strong>
                <span>{p.tagline}</span>
              </div>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          ))}
          {site.listenEverywhere.morePlatforms.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target={p.href.startsWith('http') ? '_blank' : undefined}
              rel={p.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="platforms-dialog__item"
            >
              <div>
                <strong>{p.name}</strong>
                <span>{p.note}</span>
              </div>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="platforms-dialog__rss">
          <div className="platforms-dialog__rss-label">
            <Radio size={18} aria-hidden="true" />
            <span>Direct Podcast RSS Feed</span>
          </div>
          <div className="platforms-dialog__rss-box">
            <code>{site.url}/feed.xml</code>
            <button type="button" onClick={copyRss} className="platforms-dialog__copy">
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{copied ? 'Copied' : 'Copy Feed'}</span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
