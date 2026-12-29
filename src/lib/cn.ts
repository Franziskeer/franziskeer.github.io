import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/*
 * Compone clases y deja ganar a la última cuando dos pelean por lo mismo, que
 * es lo que permite que un componente acepte `className` sin duplicar reglas.
 *
 * Las utilidades propias del tema hay que declararlas: sin esto, tailwind-merge
 * no sabe que `shadow-edge-paper` y `shadow-edge-dark` son la misma sombra ni
 * que `text-display-lg` es un cuerpo de letra y no un color.
 */
const merge = extendTailwindMerge({
  override: {
    /*
     * En Tailwind un `text-sm` trae su propio interlineado, así que por defecto
     * tailwind-merge borra el `leading` que venga antes. Aquí la escala se
     * declara sin interlineado -cada pieza elige el suyo-, de modo que ese
     * conflicto no existe y borrarlo rompía titulares.
     */
    conflictingClassGroups: { "font-size": [] },
  },
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "2xs",
            "md",
            "icon",
            "display-xs",
            "display-sm",
            "display-md",
            "display-lg",
            "display-xl",
          ],
        },
      ],
      "bg-image": [
        "bg-scene-intro",
        "bg-scene-path",
        "bg-scene-work",
        "bg-scene-skills",
        "bg-scene-off",
        "bg-cel-lead",
        "bg-halo-orange",
        "bg-screen-dots",
      ],
      shadow: [
        {
          shadow: [
            "edge-paper",
            "edge-paper-sm",
            "edge-paper-lift",
            "edge-dark",
            "edge-dark-sm",
            "edge-dark-lift",
            "btn",
            "btn-lift",
            "btn-tap",
            "chrome",
          ],
        },
      ],
      "border-w": ["border-line"],
      "border-w-t": ["border-t-line"],
      "border-w-b": ["border-b-line"],
      transition: ["transition-surface", "transition-tilt"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return merge(clsx(inputs));
}
