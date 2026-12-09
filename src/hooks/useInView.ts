import { useEffect, useState } from 'react';

/** Indique si l'élément portant cet identifiant est visible à l'écran. */
export function useInView(elementId: string): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const element = document.getElementById(elementId);
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? true), {
      threshold: 0.2,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [elementId]);

  return inView;
}
