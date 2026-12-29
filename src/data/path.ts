import type { SurfaceTone } from "../components/ui/surface";
import type { TrajectoryKey } from "../i18n/types";

export type PathStage = {
  key: TrajectoryKey;
  tone: SurfaceTone;
};

/**
 * Los tres tramos de la manguera, encajados y todos visibles. El texto sale
 * del catálogo; aquí solo se decide el orden y de qué color va cada tramo.
 */
export const pathStages: readonly PathStage[] = [
  { key: "consultora", tone: "ink" },
  { key: "transformacion", tone: "orange" },
  { key: "ahora", tone: "ink" },
];
