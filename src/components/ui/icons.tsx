/*
 * Dos iconos de Iconoir (MIT), copiados en lugar de traídos por hoja de
 * estilos: son los únicos que usa el sitio y así no viaja el set entero.
 * Miden 1em, así que su tamaño lo fija el cuerpo de letra de quien los pone.
 */

const shared = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  fill: "none",
  strokeWidth: 1.5,
  "aria-hidden": true,
  focusable: false,
} as const;

export function MailIcon({ className }: { className?: string }) {
  return (
    <svg {...shared} className={className}>
      <path
        d="M7 9L12 12.5L17 9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 17V7C2 5.89543 2.89543 5 4 5H20C21.1046 5 22 5.89543 22 7V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17Z"
        stroke="currentColor"
      />
    </svg>
  );
}

export function PinIcon({ className }: { className?: string }) {
  return (
    <svg {...shared} className={className}>
      <path
        d="M20 10C20 14.4183 12 22 12 22C12 22 4 14.4183 4 10C4 5.58172 7.58172 2 12 2C16.4183 2 20 5.58172 20 10Z"
        stroke="currentColor"
      />
      <path
        d="M12 11C12.5523 11 13 10.5523 13 10C13 9.44772 12.5523 9 12 9C11.4477 9 11 9.44772 11 10C11 10.5523 11.4477 11 12 11Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
