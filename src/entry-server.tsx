import { renderToString } from "react-dom/server";

import { App } from "./App";

/**
 * El sitio se escribe en HTML durante el build. Sale siempre en castellano:
 * es el idioma por defecto y el que lee quien llegue sin JavaScript.
 */
export function render(): string {
  return renderToString(<App />);
}
