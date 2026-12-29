import { useEffect, useRef, useState } from "react";

/**
 * Un centinela de un píxel en lo alto del documento: mientras se ve, la barra
 * está en su sitio; cuando se pierde de vista, la barra se ha despegado.
 */
export function useStuck<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const sentinel = ref.current;
    if (!sentinel || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting),
      { threshold: 0 },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, []);

  return { ref, stuck };
}
