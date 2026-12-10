'use client';

import React from 'react';
import { Pause, Play } from 'lucide-react';
import { episodes } from '@/data/site';
import { usePlayer } from './PlayerContext';

export function HeroListenButton({ label }: { label: string }) {
  const { currentEpisode, isPlaying, playEpisode } = usePlayer();
  const activeEp = currentEpisode ?? episodes[0];

  return (
    <button
      type="button"
      className="btn-solid-white"
      onClick={() => playEpisode(activeEp)}
    >
      <span className="btn-play-badge" aria-hidden="true">
        {isPlaying ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
      </span>
      <span>{isPlaying ? 'Pause Episode' : label}</span>
    </button>
  );
}
