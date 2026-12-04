import { useEffect } from 'react';

/** Auto-scrolls a horizontal scroll-snap track card by card, loops back, pauses on hover/touch. */
const useAutoSlide = (ref, delay = 3500) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let paused = false;
    const stop = () => { paused = true; };
    const go = () => { paused = false; };
    el.addEventListener('mouseenter', stop);
    el.addEventListener('mouseleave', go);
    el.addEventListener('touchstart', stop, { passive: true });
    el.addEventListener('touchend', go);
    const timer = setInterval(() => {
      if (paused || !el.firstElementChild) return;
      const step = el.firstElementChild.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0);
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: 'smooth' });
    }, delay);
    return () => {
      clearInterval(timer);
      el.removeEventListener('mouseenter', stop);
      el.removeEventListener('mouseleave', go);
      el.removeEventListener('touchstart', stop);
      el.removeEventListener('touchend', go);
    };
  }, [ref, delay]);
};

export default useAutoSlide;
