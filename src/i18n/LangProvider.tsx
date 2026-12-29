import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import { useReducedMotion } from "../hooks/useReducedMotion";
import { swapMs } from "../site.config";
import { catalogs } from "./catalogs";
import { I18nContext } from "./context";
import { defaultLang, isLang, type Lang } from "./types";

const STORAGE_KEY = "lang";

function readStoredLang(): Lang | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

/** La URL manda sobre lo guardado: un enlace compartido llega en su idioma */
function readInitialLang(): Lang {
  const fromQuery = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromQuery)) {
    return fromQuery;
  }

  return readStoredLang() ?? defaultLang;
}

export function LangProvider({ children }: { children: ReactNode }) {
  /*
   * El prerender escribe el sitio en castellano, así que la hidratación tiene
   * que empezar por ahí. La preferencia guardada se lee después de montar.
   */
  const [lang, setLang] = useState<Lang>(defaultLang);
  const [swapping, setSwapping] = useState(false);
  const reducedMotion = useReducedMotion();
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const initial = readInitialLang();
    if (initial !== defaultLang) {
      setLang(initial);
    }
  }, []);

  useEffect(() => {
    const dict = catalogs[lang];

    document.documentElement.lang = lang;
    document.title = dict.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", dict.meta.description);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* navegar en privado no debería romper el idioma */
    }

    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url);
  }, [lang]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const change = useCallback(
    (next: Lang) => {
      if (next === lang) {
        return;
      }

      if (reducedMotion) {
        setLang(next);
        return;
      }

      // El cuerpo se atenúa mientras se sustituye el texto: se ve, no se sufre
      setSwapping(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setLang(next);
        setSwapping(false);
      }, swapMs);
    },
    [lang, reducedMotion],
  );

  const value = useMemo(
    () => ({ lang, dict: catalogs[lang], swapping, setLang: change }),
    [lang, swapping, change],
  );

  return <I18nContext value={value}>{children}</I18nContext>;
}
