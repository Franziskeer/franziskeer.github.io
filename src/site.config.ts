import type { Dict } from "./i18n/types";

/**
 * Los datos que no son copy: contacto, imágenes y el índice de secciones.
 * El nombre de marca es siempre el completo; el handle de GitHub no aparece
 * en ninguna parte de la experiencia pública.
 */
export const site = {
  name: "Francisco Piñero Alpañés",
  email: "franpial98@gmail.com",
  linkedin: "https://www.linkedin.com/in/francisco-pinero-alpanes/",
  logo: "/assets/img/logo-avatar.svg",
  portrait: {
    src: "/assets/img/portrait.png",
    width: 800,
    height: 1147,
  },
} as const;

/**
 * El tono que declara cada escena. El canto del pliego flota sobre fondos
 * opuestos, así que copia el de la sección por la que va.
 */
export type SceneTone = "paper" | "ink" | "orange";

export type Section = {
  id: string;
  nav: keyof Dict["nav"];
  tone: SceneTone;
};

/** Orden del índice y del documento: es la misma lista */
export const sections: readonly Section[] = [
  { id: "inicio", nav: "intro", tone: "paper" },
  { id: "trayectoria", nav: "trajectory", tone: "ink" },
  { id: "trabajo", nav: "work", tone: "paper" },
  { id: "aptitudes", nav: "skills", tone: "orange" },
  { id: "fuera", nav: "off", tone: "paper" },
];

/**
 * Corte negro al cambiar de idioma: el cuerpo se atenúa mientras se sustituye
 * el texto. Debe ir a la par que el token `--dur-tint` del tema.
 */
export const swapMs = 200;
