import { useEffect, useRef } from 'react';

/**
 * Custom hook that uses IntersectionObserver to add a 'revealed' class
 * to elements as they scroll into the viewport, enabling CSS-driven animations.
 */
export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          observer.unobserve(el); // Only animate once
        }
      },
      { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
};

/**
 * Hook for staggered child animations — adds 'revealed' to parent,
 * CSS handles staggering via nth-child delay.
 */
export const useStaggerReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('stagger-revealed');
          observer.unobserve(el);
        }
      },
      { threshold: options.threshold || 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
};
