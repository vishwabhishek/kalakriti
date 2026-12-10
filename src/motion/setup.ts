import { gsap } from 'gsap';
import { ease, onScroll, setLoaderFormat, setTransition } from '@/engine';

export function setupMotion() {
  setLoaderFormat((p) => `${Math.round(p)}%`);

  let point = { x: innerWidth / 2, y: innerHeight / 2 };
  addEventListener(
    'pointerdown',
    (e) => {
      point = { x: e.clientX, y: e.clientY };
    },
    { passive: true },
  );

  setTransition({
    leave: (c) =>
      gsap
        .timeline()
        .set(c, { autoAlpha: 1 })
        .set(c.querySelector('.curtain__panel'), { yPercent: 0 })
        .fromTo(
          c.querySelector('.curtain__panel'),
          { clipPath: `circle(0% at ${point.x}px ${point.y}px)` },
          { clipPath: `circle(150% at ${point.x}px ${point.y}px)`, duration: 0.7, ease: ease.inOut },
        ),
    enter: (c) =>
      gsap
        .timeline()
        .to(c.querySelector('.curtain__panel'), {
          clipPath: 'circle(0% at 50% 50%)',
          duration: 0.7,
          ease: ease.inOut,
        })
        .set(c, { autoAlpha: 0 }),
  });

  onScroll(({ y }) => {
    document.documentElement.classList.toggle('is-scrolled', y > 36);
  });
}
