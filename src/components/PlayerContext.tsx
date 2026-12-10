'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { episodes, type Episode } from '@/data/site';

type PlayerState = {
  currentEpisode: Episode | null;
  isPlaying: boolean;
  progressSeconds: number;
  playbackRate: number;
  isMuted: boolean;
  playEpisode: (episode: Episode) => void;
  togglePlay: () => void;
  seekTo: (seconds: number) => void;
  skipBy: (delta: number) => void;
  cycleSpeed: () => void;
  toggleMute: () => void;
  closePlayer: () => void;
};

const PlayerContext = createContext<PlayerState | null>(null);

const SPEEDS = [1, 1.25, 1.5, 2];

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSeconds, setProgressSeconds] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  // Subtle Web Audio harmonic soundscape fallback when no external mp3 file is configured.
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

  const stopAmbientAudio = useCallback(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      try {
        masterGainRef.current.gain.setTargetAtTime(0.0001, audioCtxRef.current.currentTime, 0.12);
      } catch {
        // AudioContext already suspended
      }
    }
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
    }
  }, []);

  const ensureAmbientAudio = useCallback(
    (ep: Episode, muted: boolean) => {
      if (ep.audioUrl) {
        if (!htmlAudioRef.current) {
          htmlAudioRef.current = new Audio(ep.audioUrl);
        } else if (htmlAudioRef.current.src !== ep.audioUrl) {
          htmlAudioRef.current.src = ep.audioUrl;
        }
        htmlAudioRef.current.muted = muted;
        htmlAudioRef.current.playbackRate = playbackRate;
        htmlAudioRef.current.play().catch(() => {});
        return;
      }

      if (typeof window === 'undefined' || !('AudioContext' in window)) return;
      if (!audioCtxRef.current) {
        const ctx = new AudioContext();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);

        // Warm studio Rhodes-style harmonic chord (A2, E3, B3, C#4) at ultra-gentle level.
        const freqs = [110, 164.81, 246.94, 277.18];
        freqs.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = i % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.value = freq;
          oscGain.gain.value = i === 0 ? 0.28 : 0.12;
          osc.connect(oscGain);
          oscGain.connect(master);
          osc.start();
        });

        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      if (masterGainRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          muted ? 0.0001 : 0.035,
          audioCtxRef.current.currentTime,
          0.18,
        );
      }
    },
    [playbackRate],
  );

  const playEpisode = useCallback(
    (ep: Episode) => {
      const same = currentEpisode?.slug === ep.slug;
      if (same) {
        setIsPlaying((prev) => {
          const next = !prev;
          if (next) ensureAmbientAudio(ep, isMuted);
          else stopAmbientAudio();
          return next;
        });
        return;
      }
      setCurrentEpisode(ep);
      setProgressSeconds(0);
      setIsPlaying(true);
      ensureAmbientAudio(ep, isMuted);
    },
    [currentEpisode?.slug, ensureAmbientAudio, isMuted, stopAmbientAudio],
  );

  const togglePlay = useCallback(() => {
    if (!currentEpisode) {
      playEpisode(episodes[0]);
      return;
    }
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) ensureAmbientAudio(currentEpisode, isMuted);
      else stopAmbientAudio();
      return next;
    });
  }, [currentEpisode, ensureAmbientAudio, isMuted, playEpisode, stopAmbientAudio]);

  const seekTo = useCallback(
    (seconds: number) => {
      if (!currentEpisode) return;
      const clamped = Math.max(0, Math.min(seconds, currentEpisode.durationSeconds));
      setProgressSeconds(clamped);
      if (htmlAudioRef.current) {
        htmlAudioRef.current.currentTime = clamped;
      }
    },
    [currentEpisode],
  );

  const skipBy = useCallback(
    (delta: number) => {
      if (!currentEpisode) return;
      setProgressSeconds((prev) =>
        Math.max(0, Math.min(prev + delta, currentEpisode.durationSeconds)),
      );
    },
    [currentEpisode],
  );

  const cycleSpeed = useCallback(() => {
    setPlaybackRate((prev) => {
      const idx = SPEEDS.indexOf(prev);
      const next = SPEEDS[(idx + 1) % SPEEDS.length];
      if (htmlAudioRef.current) htmlAudioRef.current.playbackRate = next;
      return next;
    });
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (htmlAudioRef.current) htmlAudioRef.current.muted = next;
      if (masterGainRef.current && audioCtxRef.current && isPlaying) {
        masterGainRef.current.gain.setTargetAtTime(
          next ? 0.0001 : 0.035,
          audioCtxRef.current.currentTime,
          0.12,
        );
      }
      return next;
    });
  }, [isPlaying]);

  const closePlayer = useCallback(() => {
    stopAmbientAudio();
    setIsPlaying(false);
    setCurrentEpisode(null);
  }, [stopAmbientAudio]);

  useEffect(() => {
    if (!isPlaying || !currentEpisode) return;
    const id = window.setInterval(() => {
      setProgressSeconds((prev) => {
        const next = prev + playbackRate;
        if (next >= currentEpisode.durationSeconds) {
          stopAmbientAudio();
          setIsPlaying(false);
          return currentEpisode.durationSeconds;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [currentEpisode, isPlaying, playbackRate, stopAmbientAudio]);

  useEffect(() => {
    return () => {
      stopAmbientAudio();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, [stopAmbientAudio]);

  return (
    <PlayerContext.Provider
      value={{
        currentEpisode,
        isPlaying,
        progressSeconds,
        playbackRate,
        isMuted,
        playEpisode,
        togglePlay,
        seekTo,
        skipBy,
        cycleSpeed,
        toggleMute,
        closePlayer,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider');
  return ctx;
}
