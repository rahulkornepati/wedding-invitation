import { useEffect, useState } from 'react';

/* ---------------------------------------------------------------------------
 * useCountdown: live countdown to an absolute UTC timestamp. Recomputed from
 * Date.now() on every tick (no drift), aligned to the second boundary,
 * refreshed when the tab becomes visible again, clamped at zero and stopped.
 * ------------------------------------------------------------------------- */
const computeRemaining = (target) => {
  const diff = Math.max(0, target - Date.now()); // never negative
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: diff === 0,
  };
};

export function useCountdown(target) {
  const [time, setTime] = useState(() => computeRemaining(target));

  useEffect(() => {
    let id;
    const tick = () => {
      const next = computeRemaining(target);
      setTime(next);
      if (!next.done) id = setTimeout(tick, 1000 - (Date.now() % 1000) + 10);
    };
    tick();
    const onVisible = () => {
      if (!document.hidden) {
        clearTimeout(id);
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [target]);

  return time;
}

/* ---------------------------------------------------------------------------
 * Reduced-motion preference.
 * ------------------------------------------------------------------------- */
const RM_QUERY = '(prefers-reduced-motion: reduce)';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.(RM_QUERY).matches;

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const mq = window.matchMedia(RM_QUERY);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/* ---------------------------------------------------------------------------
 * useReveal: adds `.is-visible` to [data-reveal] elements as they scroll into
 * view (Intersection Observer), once.
 * ------------------------------------------------------------------------- */
export function useReveal(active) {
  useEffect(() => {
    if (!active) return undefined;
    const nodes = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [active]);
}

/* ---------------------------------------------------------------------------
 * useActiveSection: the last section whose top has passed a line 35% down the
 * viewport, or the final section once the page bottom is reached.
 * ------------------------------------------------------------------------- */
export function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = ids[0];
      if (atBottom) {
        current = ids[ids.length - 1];
      } else {
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = id;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, enabled]);

  return [active, setActive];
}
