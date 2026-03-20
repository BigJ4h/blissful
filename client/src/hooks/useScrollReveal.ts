/* ============================================================
   BLISSFUL — Scroll Reveal Hook
   Triggers entrance animations when elements enter the viewport
   ============================================================ */

import { useEffect, useRef } from 'react';

export function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold }
    );

    // Observe the element and all children with .reveal class
    const reveals = el.querySelectorAll('.reveal');
    reveals.forEach((r) => observer.observe(r));
    if (el.classList.contains('reveal')) observer.observe(el);

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

export function useIntersectionObserver(callback: (entry: IntersectionObserverEntry) => void, threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => entries.forEach(callback),
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [callback, threshold]);

  return ref;
}
