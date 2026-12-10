'use client';

import React from 'react';
import { Pause, Play } from 'lucide-react';
import { type Episode } from '@/data/site';
import { usePlayer } from './PlayerContext';

export function EpisodePlayButton({ episode }: { episode: Episode }) {
  const { currentEpisode, isPlaying, playEpisode } = usePlayer();
  const active = currentEpisode?.slug === episode.slug && isPlaying;

  return (
    <button
      type="button"
      className="btn-solid-white"
      onClick={() => playEpisode(episode)}
    >
      <span className="btn-play-badge" aria-hidden="true">
        {active ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" />}
      </span>
      <span>{active ? 'Pause Episode' : `Play ${episode.number}`}</span>
    </button>
  );
}
