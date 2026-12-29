import en from "./en.json";
import es from "./es.json";
import type { Dict, Lang } from "./types";

/**
 * Los dos idiomas viajan en el bundle. Son unos pocos kilobytes y a cambio el
 * cambio de idioma es inmediato y el prerender no depende de ninguna petición.
 */
export const catalogs: Record<Lang, Dict> = { es, en };
