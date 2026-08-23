import {
  customPalettes,
  PALETTE_SHADES,
  type CustomPalette,
  type PaletteShade,
} from '../design-system/palettes'

function paletteVar(name: string, shade: PaletteShade) {
  return `var(--${name}-${shade})`
}

function PaletteRow({ name, label, shades = PALETTE_SHADES }: CustomPalette) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-sm text-foreground capitalize">{label}</span>
        <code className="font-mono text-xs text-muted">{name}</code>
      </div>
      <div className="flex overflow-hidden rounded-md border border-border">
        {shades.map((shade) => (
          <div
            key={shade}
            title={`${name}-${shade}`}
            className="group relative h-10 min-w-0 flex-1"
            style={{ backgroundColor: paletteVar(name, shade) }}
          >
            <span
              className={`absolute inset-x-0 bottom-0.5 text-center font-mono text-[9px] opacity-0 transition-opacity group-hover:opacity-100 ${
                shade >= 500 ? 'text-white' : 'text-black/70'
              }`}
            >
              {shade}
            </span>
          </div>
        ))}
      </div>
      <code className="font-mono text-[10px] text-muted">
        bg-{name}-{'{tono}'}
      </code>
    </div>
  )
}

function CustomPalettes() {
  if (customPalettes.length === 0) {
    return (
      <p className="text-sm text-muted">
        No hay paletas registradas. Añade una en{' '}
        <code className="font-mono text-xs">src/design-system/palettes.css</code>{' '}
        y regístrala en{' '}
        <code className="font-mono text-xs">src/design-system/palettes.ts</code>.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {customPalettes.map((palette) => (
        <PaletteRow key={palette.name} {...palette} />
      ))}

      <p className="text-xs text-muted">
        Colores en{' '}
        <code className="font-mono">src/design-system/palettes.css</code> · registro
        en <code className="font-mono">src/design-system/palettes.ts</code>
      </p>
    </div>
  )
}

export default CustomPalettes
