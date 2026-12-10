# DESIGN.md — Kalakriti Talks

## Brief & Stack
- **Subject:** Kalakriti Talks — "Where Minds Meet.", a creator, founder, and personal-growth podcast studio & media platform based in India.
- **Audience:** Curious builders, creators, founders, and lifelong learners discovering long-form conversations across Spotify, Apple Podcasts, Google Podcasts, YouTube, and Amazon Music.
- **Stack:** Next.js 16 (App Router, TypeScript) + GSAP (ScrollTrigger, SplitText) + Lenis smooth scroll + custom CSS design tokens (`next/font/google`: Plus Jakarta Sans + JetBrains Mono). Chosen for clean multi-page routing across Home, About Us, Episodes, Topics, Guests, Blog, Contact, and Coming Soon with shared persistent studio audio player state and server-rendered SEO metadata.

## Concept Card
```
Idea:        A royal-blue broadcast studio on air: the waveform behind the desk never stops listening, and every episode opens straight into an interactive listening room.
Metaphor:    An on-air studio console where acoustic waves connect hero, episodes, and live playback.
Signature:   The Studio Waveform & Persistent Audio Console (one GSAP-ticker clock animates subtle ambient waveform bars in the hero and responds to pointer hover + active Web Audio playback).
Emotion:     Warm clarity and focused curiosity — bold studio royal blue paired with clean editorial daylight sections.
Motion verb: Broadcast & resonate — crisp upward reveals out of clean masks, gentle studio waveform breathing at rest.
Screenshot:  The deep cobalt hero framing "Where Minds Meet." beside the studio condenser mic, headphones, and branded Kalakriti Talks mug.
```

## Art Direction & Tokens
- **Palette (sampled directly from the Kalakriti Talks mockups):**
  - `--c-blue-950`: `#012573` (deep royal studio bottom gradient)
  - `--c-blue-900`: `#013BA9` (footer & deep royal surface)
  - `--c-blue-800`: `#0234A2` (listen-everywhere & hero mid band)
  - `--c-blue-700`: `#0044C4` (primary brand royal blue — headings, buttons, icons)
  - `--c-blue-600`: `#0158E5` (logo bright cobalt & active accents)
  - `--c-cyan-500`: `#0E76FF` (electric blue "SOON" display accent)
  - `--c-surface-white`: `#FFFFFF` (About section ground)
  - `--c-surface-tint`: `#EEF4FF` (Featured Episodes section & About card tint)
  - `--c-surface-card`: `#F3F7FD` (About feature cards & Stay Connected band)
  - `--c-ink-dark`: `#14213D` (editorial dark text on light bands)
  - `--c-ink-muted`: `#4B5B7C` (secondary body copy on light surfaces, AA contrast >= 4.5:1)
  - `--c-ink-light`: `#FFFFFF` (primary text on royal blue)
  - `--c-ink-light-muted`: `#D6E4FF` (subtitles on royal blue, AA contrast >= 7:1)
  - `--c-line-dark`: `rgba(0, 68, 196, 0.14)`
  - `--c-line-light`: `rgba(255, 255, 255, 0.22)`
- **Typography:**
  - `--f-display` & `--f-body`: `Plus Jakarta Sans` (weights 400, 500, 600, 700, 800) — clean geometric neo-grotesk matching the mockups.
  - `--f-mono`: `JetBrains Mono` (weights 500, 700) with `font-variant-numeric: tabular-nums` for episode numbers (`EP. 23`) and timecodes (`45:12`).
- **Grid & Shape:**
  - Max container `1240px` with responsive fluid gutter `clamp(1.25rem, 4vw, 3rem)`.
  - Consistent radius system: `8px` buttons/inputs/badges, `12px` feature/episode/platform cards, `9999px` pill/circle controls.
- **Genericness Check:**
  - Avoids SaaS purple/teal gradients, generic dark-mode glass blobs, and Inter/Fraunces defaults.
  - Uses the exact alternating chapter rhythm from the brand screenshots: Deep Cobalt Studio Hero -> Crisp White About -> Ice Blue Featured Episodes Carousel -> Cobalt Listen Everywhere -> Pale Mist Newsletter -> Deep Cobalt Footer, plus the exact Coming Soon layout at `/coming-soon`.

## Idle Motion Decision
- Lightweight GSAP-ticker vertical soundwave bars behind the hero studio microphone pulse subtly at rest (24 GPU-composited `scaleY` transforms, paused when scrolled off-screen and disabled under `prefers-reduced-motion`).
