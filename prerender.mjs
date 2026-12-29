import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/*
 * El último paso del build: coge el index.html que ha dejado Vite -con sus
 * enlaces a JS y CSS ya resueltos- y le incrusta el HTML de la página.
 *
 * A partir de aquí `dist/` se lee entero sin JavaScript. El script solo añade
 * idioma, entrada por scroll, canto y filtros sobre algo que ya está escrito.
 */

const root = dirname(fileURLToPath(import.meta.url));
const template = join(root, "dist", "index.html");
const PLACEHOLDER = "<!--app-html-->";

const html = readFileSync(template, "utf8");

if (!html.includes(PLACEHOLDER)) {
  throw new Error(`Falta ${PLACEHOLDER} en dist/index.html`);
}

const { render } = await import("./dist-server/entry-server.js");

writeFileSync(template, html.replace(PLACEHOLDER, render()), "utf8");

console.log("prerender: dist/index.html escrito con la página en castellano");
