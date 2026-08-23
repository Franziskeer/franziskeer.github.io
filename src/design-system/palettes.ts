/**
 * Registro de paletas personalizadas para el showcase.
 *
 * Cómo añadir una paleta:
 * 1. Define los colores en `palettes.css` (variables `--{nombre}-{tono}` + `@theme`)
 * 2. Añade una entrada aquí con el mismo `name`
 * 3. Usa clases Tailwind: `bg-{nombre}-500`, `text-{nombre}-700`, etc.
 */
export const PALETTE_SHADES = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const

export type PaletteShade = (typeof PALETTE_SHADES)[number]

export type CustomPalette = {
  /** Prefijo de variable CSS y clase Tailwind (p. ej. "accent" → bg-accent-500) */
  name: string
  /** Nombre visible en el showcase */
  label: string
  /** Tonos disponibles — por defecto todos */
  shades?: readonly PaletteShade[]
}

const SHADES_50_900 = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const

export const customPalettes: CustomPalette[] = [
  { name: 'primary', label: 'Primary', shades: SHADES_50_900 },
  { name: 'accent', label: 'Accent', shades: SHADES_50_900 },
  { name: 'gray', label: 'Gray', shades: SHADES_50_900 },
  { name: 'success', label: 'Success', shades: SHADES_50_900 },
  { name: 'error', label: 'Error', shades: SHADES_50_900 },
  { name: 'warning', label: 'Warning', shades: SHADES_50_900 },
  { name: 'info', label: 'Info', shades: SHADES_50_900 },
]
