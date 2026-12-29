# Portfolio - Francisco Piñero Alpañés

Sitio estático publicado en GitHub Pages. React + Vite + Tailwind, con el HTML
escrito durante el build: `dist/` se lee entero sin JavaScript.

## Comandos

```bash
npm install
npm run dev        # desarrollo en localhost:5173
npm run build      # cliente + servidor + prerender -> dist/
npm run preview    # sirve dist/ tal cual se publica
npm run typecheck  # tsc --noEmit
```

`npm run build` encadena tres pasos: compila el cliente, compila el punto de
entrada de servidor y ejecuta `prerender.mjs`, que incrusta la página en
castellano dentro de `dist/index.html`. El JavaScript solo añade después el
cambio de idioma, la entrada por scroll, el canto del pliego y los filtros.

## Cómo está montado

```
index.html            plantilla: enlaces del build y el hueco del prerender
prerender.mjs         escribe la página dentro de dist/index.html
public/assets/img/    favicon, retrato, logo, estrella
src/
  entry-client.tsx    hidratación y marca `js` en el documento
  entry-server.tsx    render a texto para el prerender
  site.config.ts      contacto, imágenes e índice de secciones
  styles/             theme (vocabulario), base (elementos), utilities (lo demás)
  i18n/               catálogos ES/EN, proveedor de idioma y tipos
  data/               trayectoria, trabajo y habilidades como datos
  hooks/              entrada por scroll, cabecera pegada, sección activa
  components/         layout, ui, scenes, intro, skills
```

## Dónde se toca cada cosa

- **Color, tipografía, trazo, tiempos**: [`src/styles/theme.css`](src/styles/theme.css).
  Es el único mando; todo lo demás lo consume como utilidades de Tailwind.
- **Copy**: [`src/i18n/es.json`](src/i18n/es.json) y
  [`src/i18n/en.json`](src/i18n/en.json). El castellano fija la forma del
  catálogo: si al inglés le falta una clave, no compila.
- **Contenido de las escenas**: `src/data/`. Añadir una pieza de trabajo es una
  entrada en [`work.ts`](src/data/work.ts) más su texto en los dos catálogos.
- **Contacto y secciones**: [`src/site.config.ts`](src/site.config.ts).

## Publicar

Sitio de usuario en `franziskeer.github.io`. El workflow
[`deploy.yml`](.github/workflows/deploy.yml) compila y publica en cada push a
`main`; en Settings → Pages hay que tener seleccionado **GitHub Actions** como
origen. `dist/` no se versiona.

## Marca

La marca pública es **Francisco Piñero Alpañés**. El usuario de GitHub es solo
técnico y no aparece en ninguna parte de la interfaz.
