'use client';

import React from 'react';
import Link from 'next/link';
import { Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX, X } from 'lucide-react';
import { usePlayer } from './PlayerContext';

function formatTime(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function StudioPlayer() {
  const {
    currentEpisode,
    isPlaying,
    progressSeconds,
    playbackRate,
    isMuted,
    togglePlay,
    seekTo,
    skipBy,
    cycleSpeed,
    toggleMute,
    closePlayer,
  } = usePlayer();

  if (!currentEpisode) return null;

  return (
    <aside
      className="studio-player"
      aria-label="Podcast audio player"
      data-lenis-prevent
    >
      <div className="container studio-player__inner">
        <div className="studio-player__meta">
          <span className="studio-player__badge">{currentEpisode.number}</span>
          <div className="studio-player__titles">
            <Link href={`/episodes/${currentEpisode.slug}`} className="studio-player__title">
              {currentEpisode.title}
            </Link>
            <span className="studio-player__guest">{currentEpisode.guest.name}</span>
          </div>
        </div>

        <div className="studio-player__controls">
          <div className="studio-player__buttons">
            <button
              type="button"
              className="studio-player__icon-btn"
              onClick={() => skipBy(-15)}
              aria-label="Rewind 15 seconds"
            >
              <RotateCcw size={16} />
            </button>

            <button
              type="button"
              className="studio-player__play-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause episode' : 'Play episode'}
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>

            <button
              type="button"
              className="studio-player__icon-btn"
              onClick={() => skipBy(15)}
              aria-label="Forward 15 seconds"
            >
              <RotateCw size={16} />
            </button>
          </div>

          <div className="studio-player__scrubber">
            <span className="studio-player__time">{formatTime(progressSeconds)}</span>
            <input
              type="range"
              min={0}
              max={currentEpisode.durationSeconds}
              value={progressSeconds}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Seek episode playback position"
              className="studio-player__range"
            />
            <span className="studio-player__time">{currentEpisode.duration}</span>
          </div>
        </div>

        <div className="studio-player__extra">
          <button
            type="button"
            className="studio-player__speed"
            onClick={cycleSpeed}
            aria-label={`Playback speed ${playbackRate}x. Click to cycle speed.`}
          >
            {playbackRate}x
          </button>

          <button
            type="button"
            className="studio-player__icon-btn"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <button
            type="button"
            className="studio-player__icon-btn"
            onClick={closePlayer}
            aria-label="Close audio player"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
