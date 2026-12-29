import { createContext } from "react";

import type { Dict, Lang } from "./types";

export type I18nValue = {
  lang: Lang;
  dict: Dict;
  /** true mientras el cuerpo está atenuado, entre un idioma y el siguiente */
  swapping: boolean;
  setLang: (lang: Lang) => void;
};

export const I18nContext = createContext<I18nValue | null>(null);
