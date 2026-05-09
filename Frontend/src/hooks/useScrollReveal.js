import { useEffect } from 'react';

/**
 * Attach IntersectionObserver to all .reveal elements.
 * Call inside any page component that needs scroll animations.
 */
const useScrollReveal = (deps = []) => {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
};

export default useScrollReveal;
