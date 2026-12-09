import { useLayoutEffect, useRef, useState, type RefObject } from 'react';

/** Indique si l'élément tient en entier dans la hauteur de la fenêtre, marge comprise. */
export function useFitsInViewport<T extends HTMLElement>(margin: number): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [fits, setFits] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => setFits(element.getBoundingClientRect().height + margin <= window.innerHeight);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [margin]);

  return [ref, fits];
}
