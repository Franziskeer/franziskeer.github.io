import { HalfMoon, SunLight } from 'iconoir-react'
import { useTheme } from '../hooks/useTheme'

function ThemeToggle() {
  const { toggle, isDark } = useTheme()

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
      onClick={toggle}
      className="relative h-8 w-14 shrink-0 rounded-full border border-border bg-surface p-1 transition-colors"
    >
      <SunLight
        width={14}
        height={14}
        className="pointer-events-none absolute left-1.5 top-1/2 -translate-y-1/2 text-muted"
      />
      <HalfMoon
        width={14}
        height={14}
        className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-muted"
      />
      <span
        aria-hidden="true"
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-background shadow-sm transition-transform duration-200 ease-in-out ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <HalfMoon width={14} height={14} />
        ) : (
          <SunLight width={14} height={14} />
        )}
      </span>
    </button>
  )
}

export default ThemeToggle
