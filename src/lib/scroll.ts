import { animate } from 'framer-motion';

// Height kept clear for the floating nav bar.
const NAV_OFFSET = 88;

let active: { stop: () => void } | null = null;

/**
 * Scrolls to a section faster than the browser's built-in smooth scroll.
 * Duration scales with distance (0.3s–0.75s). Any wheel or touch input
 * cancels it so the user is never fighting the animation, and it jumps
 * instantly when the OS asks for reduced motion.
 */
export const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;

  const start = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const target = Math.min(maxScroll, Math.max(0, el.getBoundingClientRect().top + start - NAV_OFFSET));
  const distance = Math.abs(target - start);
  const focusTarget = () => el.focus({ preventScroll: true });

  active?.stop();

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || distance < 2) {
    window.scrollTo(0, target);
    focusTarget();
    return;
  }

  const cancel = () => active?.stop();
  const cleanup = () => {
    window.removeEventListener('wheel', cancel);
    window.removeEventListener('touchstart', cancel);
  };
  window.addEventListener('wheel', cancel, { passive: true });
  window.addEventListener('touchstart', cancel, { passive: true });

  const controls = animate(start, target, {
    duration: Math.min(0.75, 0.3 + distance / 6000),
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (v) => window.scrollTo(0, v),
    onComplete: () => {
      cleanup();
      focusTarget();
    },
  });

  active = {
    stop: () => {
      controls.stop();
      cleanup();
      active = null;
    },
  };
};
