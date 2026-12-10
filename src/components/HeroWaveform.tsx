'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/engine';
import { usePage } from '@/engine/next';
import { usePlayer } from './PlayerContext';

const BAR_COUNT = 26;

export function HeroWaveform() {
  const containerRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const { isPlaying } = usePlayer();
  const playingRef = useRef(isPlaying);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  usePage(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(el);

    let pointerBoost = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const inside =
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      pointerBoost = inside ? 0.35 : 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const tick = (time: number) => {
      if (!visible) return;
      const amp = playingRef.current ? 1.35 : 0.72 + pointerBoost;
      for (let i = 0; i < BAR_COUNT; i++) {
        const bar = barsRef.current[i];
        if (!bar) continue;
        const envelope = Math.sin((i / (BAR_COUNT - 1)) * Math.PI);
        const wave = 0.35 + 0.65 * Math.abs(Math.sin(time * 1.9 + i * 0.48));
        const scale = Math.max(0.18, Math.min(1.4, envelope * wave * amp + 0.16));
        bar.style.transform = `scaleY(${scale.toFixed(3)})`;
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onMove);
      io.disconnect();
    };
  });

  return (
    <div ref={containerRef} className="hero-waveform" aria-hidden="true">
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        <span
          key={i}
          ref={(node) => {
            barsRef.current[i] = node;
          }}
          className="hero-waveform__bar"
          style={{
            transform: `scaleY(${(0.28 + 0.55 * Math.sin((i / (BAR_COUNT - 1)) * Math.PI)).toFixed(2)})`,
          }}
        />
      ))}
    </div>
  );
}
