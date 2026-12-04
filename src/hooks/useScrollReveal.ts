import { useEffect } from 'react';

/**
 * Observes `.reveal-item` elements and applies `.is-visible` when they enter
 * the viewport. Falls back immediately if IntersectionObserver is unavailable
 * or the user prefers reduced motion.
 */
export function useScrollReveal(dependencyKey: string | number = 0): void {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    if (items.length === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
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
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    items.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [dependencyKey]);
}
