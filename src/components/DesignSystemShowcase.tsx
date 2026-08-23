import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Code,
  Github,
  IconoirProvider,
  Mail,
  Palette,
  Sparks,
  Xmark,
} from 'iconoir-react'
import ThemeToggle from './ThemeToggle'
import CustomPalettes from './CustomPalettes'

const colors = [
  { name: 'background', className: 'bg-background', text: 'text-foreground' },
  { name: 'foreground', className: 'bg-foreground', text: 'text-background' },
  { name: 'muted', className: 'bg-muted', text: 'text-background' },
  { name: 'border', className: 'bg-border', text: 'text-foreground' },
  { name: 'surface', className: 'bg-surface', text: 'text-foreground' },
  { name: 'inverse', className: 'bg-inverse', text: 'text-inverse-foreground' },
  { name: 'primary', className: 'bg-primary', text: 'text-primary-foreground' },
  { name: 'accent', className: 'bg-accent', text: 'text-accent-foreground' },
  { name: 'success', className: 'bg-success', text: 'text-background' },
  { name: 'error', className: 'bg-error', text: 'text-background' },
  { name: 'warning', className: 'bg-warning', text: 'text-background' },
  { name: 'info', className: 'bg-info', text: 'text-background' },
] as const

const iconSamples = [
  { icon: Github, name: 'Github' },
  { icon: Mail, name: 'Mail' },
  { icon: ArrowUpRight, name: 'ArrowUpRight' },
  { icon: Code, name: 'Code' },
  { icon: Palette, name: 'Palette' },
  { icon: Sparks, name: 'Sparks' },
] as const

const iconSizes = [
  { size: 16, label: '16px' },
  { size: 20, label: '20px' },
  { size: 24, label: '24px' },
  { size: 32, label: '32px' },
] as const

const fontSizes = [
  { token: 'text-xs', sample: 'Extra small' },
  { token: 'text-sm', sample: 'Small' },
  { token: 'text-base', sample: 'Base' },
  { token: 'text-lg', sample: 'Large' },
  { token: 'text-xl', sample: 'Extra large' },
  { token: 'text-2xl', sample: '2XL' },
  { token: 'text-3xl', sample: '3XL' },
  { token: 'text-4xl', sample: '4XL' },
  { token: 'text-5xl', sample: '5XL' },
  { token: 'text-display', sample: 'Display' },
] as const

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="border-b border-border pb-12 last:border-b-0 last:pb-0">
      <h2 className="mb-6 text-xl">{title}</h2>
      {children}
    </section>
  )
}

function DesignSystemShowcase() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <IconoirProvider iconProps={{ width: 20, height: 20, strokeWidth: 1.5 }}>
      {open && (
        <button
          type="button"
          aria-label="Cerrar design system"
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        />
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Design System"
          className="fixed bottom-24 right-6 z-50 flex max-h-[calc(100svh-7rem)] w-[min(100vw-3rem,42rem)] flex-col overflow-hidden rounded-xl border border-border bg-background shadow-2xl"
        >
          <div className="overflow-y-auto px-6 py-8">
            <header className="mb-12 flex items-start justify-between gap-4">
              <div>
                <h1 className="text-4xl">Design System</h1>
                <p className="mt-3 text-lg">
                  Referencia visual de tokens de color y tipografía.
                </p>
              </div>
              <ThemeToggle />
            </header>

            <div className="flex flex-col gap-12">
              <Section title="Tokens semánticos">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {colors.map(({ name, className, text }) => (
                    <div key={name} className="flex flex-col gap-2">
                      <div
                        className={`flex h-20 items-end rounded-lg border border-border p-3 ${className}`}
                      >
                        <span className={`font-mono text-xs ${text}`}>
                          {name}
                        </span>
                      </div>
                      <code className="font-mono text-xs text-muted">
                        --{name}
                      </code>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="Paletas personalizadas">
                <CustomPalettes />
              </Section>

              <Section title="Tipografía">
                <div className="mb-10 flex flex-col gap-4">
                  {(
                    [
                      ['font-sans', 'Sora — cuerpo de texto'],
                      ['font-heading', 'Brasika — títulos'],
                      ['font-mono', 'Mono — código y etiquetas'],
                    ] as const
                  ).map(([token, label]) => (
                    <div
                      key={token}
                      className="rounded-lg border border-border bg-surface px-5 py-4"
                    >
                      <p className={`${token} text-lg text-foreground`}>
                        {label}
                      </p>
                      <code className="mt-1 block font-mono text-xs text-muted">
                        {token}
                      </code>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-6">
                  {fontSizes.map(({ token, sample }) => (
                    <div
                      key={token}
                      className="flex items-baseline justify-between gap-4 border-b border-border pb-4 last:border-b-0"
                    >
                      <p className={`${token} text-foreground`}>{sample}</p>
                      <code className="shrink-0 font-mono text-xs text-muted">
                        {token}
                      </code>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="Iconos">
                <p className="mb-6 text-sm">
                  Librería{' '}
                  <a
                    href="https://iconoir.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent underline-offset-2 hover:underline"
                  >
                    Iconoir
                  </a>{' '}
                  via{' '}
                  <code className="font-mono text-xs">iconoir-react</code>
                </p>

                <div className="mb-10 flex flex-wrap items-end gap-8">
                  {iconSizes.map(({ size, label }) => (
                    <div key={size} className="flex flex-col items-center gap-2">
                      <Sparks
                        width={size}
                        height={size}
                        className="text-foreground"
                      />
                      <code className="font-mono text-xs text-muted">
                        {label}
                      </code>
                    </div>
                  ))}
                </div>

                <div className="mb-10 flex flex-wrap gap-6">
                  {(
                    [
                      ['text-foreground', 'foreground'],
                      ['text-muted', 'muted'],
                      ['text-accent', 'accent'],
                    ] as const
                  ).map(([className, label]) => (
                    <div key={label} className="flex items-center gap-2">
                      <Palette className={className} />
                      <code className="font-mono text-xs text-muted">
                        {label}
                      </code>
                    </div>
                  ))}
                </div>

                <div className="mb-10 grid grid-cols-3 gap-4 sm:grid-cols-6">
                  {iconSamples.map(({ icon: Icon, name }) => (
                    <div
                      key={name}
                      className="flex flex-col items-center gap-2 rounded-lg border border-border bg-surface px-3 py-4"
                    >
                      <Icon className="text-foreground" />
                      <code className="font-mono text-xs text-muted">
                        {name}
                      </code>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-sans text-sm text-primary-foreground"
                  >
                    <Mail />
                    Contacto
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2 font-sans text-sm text-foreground"
                  >
                    <Github />
                    GitHub
                  </button>
                </div>
              </Section>

              <Section title="Componentes base">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="rounded-md bg-primary px-4 py-2 font-sans text-sm text-primary-foreground"
                  >
                    Accent
                  </button>
                  <button
                    type="button"
                    className="rounded-md border border-border bg-background px-4 py-2 font-sans text-sm text-foreground"
                  >
                    Outline
                  </button>
                  <code className="rounded bg-surface px-3 py-1.5 font-mono text-sm text-foreground">
                    inline code
                  </code>
                </div>
              </Section>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        aria-label={open ? 'Cerrar design system' : 'Abrir design system'}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <Xmark width={24} height={24} /> : <Palette width={24} height={24} />}
      </button>
    </IconoirProvider>
  )
}

export default DesignSystemShowcase
