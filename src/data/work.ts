import type { WorkKey } from "../i18n/types";

/**
 * Los cels del tablero. `lead` va a sangre y respira más; `cel` es la pieza
 * normal; `note` es la nota al margen, de trazo discontinuo.
 *
 * Añadir una pieza es añadir una entrada aquí y su copy en los dos catálogos.
 */
export type WorkPiece =
  | { variant: "lead" | "cel"; key: WorkKey; index: string }
  | { variant: "note"; key: "coffizine" };

export const workPieces: readonly WorkPiece[] = [
  { variant: "lead", key: "gastos", index: "01" },
  { variant: "cel", key: "ai", index: "02" },
  { variant: "cel", key: "vision", index: "03" },
  { variant: "cel", key: "queues", index: "04" },
  { variant: "cel", key: "delivery", index: "05" },
  { variant: "note", key: "coffizine" },
];
