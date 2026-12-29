import type { CSSProperties } from "react";

import type { SectionState } from "../../hooks/useSectionTracker";
import { useI18n } from "../../i18n/useI18n";
import { cn } from "../../lib/cn";
import { sections } from "../../site.config";

/*
 * El canto del pliego
 *
 * El índice no ocupa barra: vive en el margen como las marcas del canto de un
 * cuaderno. Cada sección es una raya que cruza la línea; la activa se alarga y
 * se tiñe. La línea se rellena de naranja hasta donde vas.
 *
 * El canto flota sobre escenas de fondos opuestos, así que el color no puede
 * ser fijo: copia el tono que declara la sección por la que va la lectura.
 *
 * La etiqueta solo aparece al pasar por el canto o al tabular. En reposo el
 * margen queda limpio y la sección activa se reconoce por la raya larga: si la
 * etiqueta estuviera siempre puesta, invadiría el texto en pantallas justas.
 *
 * Por debajo de 1200px el margen ya no da para un canto sin pisar el texto,
 * así que se tumba abajo y se queda solo con las marcas. La solución
 * definitiva de móvil está sin decidir.
 */
export function Rail({ activeId, progress, tone }: SectionState) {
  const { dict } = useI18n();

  return (
    <nav
      aria-labelledby="rail-label"
      data-tone={tone}
      style={{ "--rail-progress": progress } as CSSProperties}
      className={cn(
        "group/rail fixed top-1/2 left-[clamp(14px,2vw,26px)] z-7 grid -translate-y-1/2 gap-34",
        "text-ink transition-colors duration-(--dur-nav) ease-ink data-[tone=ink]:text-paper-light",
        "max-lg:top-auto max-lg:bottom-16 max-lg:left-1/2 max-lg:translate-y-0 max-lg:-translate-x-1/2",
        "max-lg:grid-flow-col max-lg:gap-14 max-lg:rounded-full max-lg:border-line max-lg:border-ink",
        "max-lg:bg-paper-light/88 max-lg:px-14 max-lg:py-10 max-lg:text-ink max-lg:backdrop-blur-[10px]",
      )}
    >
      <span id="rail-label" className="sr-only">
        {dict.nav.label}
      </span>

      {/* La línea del canto y, encima, lo recorrido */}
      <span
        aria-hidden="true"
        className="absolute -top-14 -bottom-14 left-6 w-[var(--line)] rounded-full bg-current opacity-30 max-lg:hidden"
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute -top-14 left-6 h-[calc((100%+28px)*var(--rail-progress,0))] w-[var(--line)] rounded-full",
          "bg-orange transition-[height] duration-(--dur-lift) ease-ink",
          "group-data-[tone=orange]/rail:bg-ink max-lg:hidden",
        )}
      />

      {sections.map((section) => {
        const current = section.id === activeId;

        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={current ? "true" : undefined}
            className={cn(
              "group/mark relative flex h-[var(--line)] items-center gap-14 text-current",
              "max-lg:h-15 max-lg:w-[var(--line)]",
            )}
          >
            {/* La raya del canto: cruza la línea, como una marca de medida */}
            <span
              aria-hidden="true"
              className={cn(
                "h-[var(--line)] w-15 rounded-full bg-current",
                "transition-[width,height,background-color] duration-(--dur-hover) ease-ink",
                "group-hover/mark:w-22",
                "max-lg:h-15 max-lg:w-[var(--line)] max-lg:group-hover/mark:h-22 max-lg:group-hover/mark:w-[var(--line)]",
                current &&
                  "w-30 bg-orange group-data-[tone=orange]/rail:bg-ink max-lg:h-22 max-lg:w-[var(--line)]",
              )}
            />
            <span
              className={cn(
                "text-2xs font-semibold tracking-caps uppercase whitespace-nowrap",
                "-translate-x-8 opacity-0 transition-[opacity,translate] duration-(--dur-hover) ease-ink",
                "group-hover/rail:translate-x-0 group-hover/rail:opacity-100",
                "group-focus-within/rail:translate-x-0 group-focus-within/rail:opacity-100",
                current && "text-orange group-data-[tone=orange]/rail:text-ink",
                "max-lg:hidden",
              )}
            >
              {dict.nav[section.nav]}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
