import es from "./es.json";

export const langs = ["es", "en"] as const;

export type Lang = (typeof langs)[number];

/** Se diseña y se redacta primero en castellano; el inglés es el segundo locale */
export const defaultLang: Lang = "es";

/**
 * La forma del catálogo la fija el castellano. Cualquier clave que falte o
 * sobre en `en.json` es un error de compilación, no una cadena en blanco en
 * pantalla.
 */
export type Dict = typeof es;

export type TrajectoryKey = Exclude<keyof Dict["trajectory"], "title" | "lead">;

export type WorkKey = Exclude<
  keyof Dict["work"],
  "title" | "lead" | "coffizine"
>;

export type SkillGroup = keyof Dict["skills"]["groups"];

export function isLang(value: unknown): value is Lang {
  return langs.includes(value as Lang);
}
