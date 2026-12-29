import { useEffect, useState } from "react";

import type { Section, SceneTone } from "../site.config";

export type SectionState = {
  /** null cuando ninguna sección ocupa la banda de lectura */
  activeId: string | null;
  /** de 0 a 1: hasta dónde se ha rellenado el canto */
  progress: number;
  tone: SceneTone;
};

/**
 * Sigue por qué sección va la lectura. La banda que decide es la franja
 * central del viewport, no el borde: una sección cuenta cuando se está
 * leyendo, no cuando asoma.
 */
export function useSectionTracker(sections: readonly Section[]): SectionState {
  const [state, setState] = useState<SectionState>({
    activeId: null,
    progress: 0,
    tone: "paper",
  });

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return;
    }

    const tracked = sections
      .map((section) => ({
        section,
        element: document.getElementById(section.id),
      }))
      .filter(
        (entry): entry is { section: Section; element: HTMLElement } =>
          entry.element !== null,
      );

    if (tracked.length === 0) {
      return;
    }

    const visible = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target);
          } else {
            visible.delete(entry.target);
          }
        }

        const index = tracked.findIndex((entry) => visible.has(entry.element));

        // Sin sección en la banda solo se apaga la marca: el canto se queda
        // relleno hasta donde llegó y conserva el tono de la última escena
        if (index === -1) {
          setState((previous) => ({ ...previous, activeId: null }));
          return;
        }

        setState({
          activeId: tracked[index].section.id,
          progress: (index + 1) / tracked.length,
          tone: tracked[index].section.tone,
        });
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );

    tracked.forEach((entry) => observer.observe(entry.element));

    return () => observer.disconnect();
  }, [sections]);

  return state;
}
