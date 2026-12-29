import { cn } from "../../lib/cn";

/*
 * Superficie de papel: borde de tinta, esquina redonda y sombra dura. Es la
 * misma pieza en trayectoria, trabajo y habilidades, así que el vocabulario
 * vive una sola vez aquí y cada escena elige tono y gesto.
 *
 * Para una superficie nueva se añade una entrada a estas tablas; no hace falta
 * tocar ninguna escena ni escribir un selector.
 */

export type SurfaceTone =
  | "paper"
  | "paperLight"
  | "ink"
  | "orange"
  | "cel"
  | "ghost";

export type SurfaceLift = "none" | "rise" | "riseSoft" | "grow";

const base = "border-line rounded-card";

const tones: Record<SurfaceTone, string> = {
  paper: "border-ink bg-paper shadow-edge-paper max-sm:shadow-edge-paper-sm",
  paperLight:
    "border-ink bg-paper-light shadow-edge-paper max-sm:shadow-edge-paper-sm",
  // Papel en negativo: la superficie va en tinta y la sombra se hace densa
  ink: "border-paper-light bg-ink text-paper-light shadow-edge-dark max-sm:shadow-edge-dark-sm",
  // Cartulina naranja sobre celuloide: el filo sigue siendo el de la escena oscura
  orange:
    "border-ink bg-linear-165/srgb from-orange to-orange-deep text-ink shadow-edge-dark max-sm:shadow-edge-dark-sm",
  cel: "border-ink bg-cel-lead shadow-edge-paper max-sm:shadow-edge-paper-sm",
  // Nota al margen: mismo trazo, sin relleno ni relieve
  ghost: "border-ink border-dashed bg-transparent shadow-none hover:border-orange",
};

const lifts: Record<SurfaceLift, string> = {
  none: "",
  rise: "transition-surface hover:-translate-x-2 hover:-translate-y-6 hover:shadow-edge-paper-lift",
  riseSoft:
    "transition-surface [--surface-dur:var(--dur-hover)] hover:-translate-x-2 hover:-translate-y-4 hover:shadow-edge-paper-lift",
  // El fotograma que señalas se adelanta y se come un poco a sus vecinos
  grow: "transition-surface hover:scale-[1.03] hover:shadow-edge-dark-lift",
};

export function surface(
  tone: SurfaceTone = "paper",
  lift: SurfaceLift = "none",
  className?: string,
): string {
  return cn(base, tones[tone], lifts[lift], className);
}
