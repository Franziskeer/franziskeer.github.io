import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "./useReducedMotion";

/*
 * La entrada de tinta llega una vez y son decenas de elementos, así que todos
 * comparten un solo observador en lugar de montar uno por pieza.
 */
const listeners = new WeakMap<Element, () => void>();
let shared: IntersectionObserver | null = null;

function observer(): IntersectionObserver {
  shared ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        listeners.get(entry.target)?.();
        listeners.delete(entry.target);
        shared?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
  );

  return shared;
}

export function useReveal<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [isIn, setIsIn] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    if (reducedMotion || !("IntersectionObserver" in window)) {
      setIsIn(true);
      return;
    }

    listeners.set(element, () => setIsIn(true));
    observer().observe(element);

    return () => {
      listeners.delete(element);
      observer().unobserve(element);
    };
  }, [reducedMotion]);

  return { ref, isIn };
}
