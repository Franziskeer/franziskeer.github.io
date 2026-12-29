import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Code,
  Github,
  IconoirProvider,
  Mail,
  Palette,
  Sparks,
  Xmark,
} from "iconoir-react";

const paletteShades = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900,
] as const;

/** Añade entradas tras definir colores en `palettes.css`. */
const customPalettes = [
  { name: "primary", label: "Primary" },
  { name: "accent", label: "Accent" },
  { name: "gray", label: "Gray" },
  { name: "success", label: "Success" },
  { name: "error", label: "Error" },
  { name: "warning", label: "Warning" },
  { name: "info", label: "Info" },
] as const;

const semanticTokens = [
  { name: "background", bg: "bg-background", text: "text-foreground" },
  { name: "foreground", bg: "bg-foreground", text: "text-background" },
  { name: "muted", bg: "bg-muted", text: "text-background" },
  { name: "border", bg: "bg-border", text: "text-foreground" },
  { name: "surface", bg: "bg-surface", text: "text-foreground" },
  { name: "inverse", bg: "bg-inverse", text: "text-inverse-foreground" },
  { name: "primary", bg: "bg-primary", text: "text-primary-foreground" },
  { name: "accent", bg: "bg-accent", text: "text-accent-foreground" },
  { name: "success", bg: "bg-success", text: "text-background" },
  { name: "error", bg: "bg-error", text: "text-background" },
  { name: "warning", bg: "bg-warning", text: "text-background" },
  { name: "info", bg: "bg-info", text: "text-background" },
] as const;

const fontFamilies = [
  ["font-sans", "Sora - cuerpo de texto"],
  ["font-heading", "Brasika - títulos"],
  ["font-mono", "Mono - código y etiquetas"],
] as const;

const fontSizes = [
  ["text-xs", "Extra small"],
  ["text-sm", "Small"],
  ["text-base", "Base"],
  ["text-lg", "Large"],
  ["text-xl", "Extra large"],
  ["text-2xl", "2XL"],
  ["text-3xl", "3XL"],
  ["text-4xl", "4XL"],
  ["text-5xl", "5XL"],
  ["text-display", "Display"],
] as const;

const iconSamples = [
  { icon: Github, name: "Github" },
  { icon: Mail, name: "Mail" },
  { icon: ArrowUpRight, name: "ArrowUpRight" },
  { icon: Code, name: "Code" },
  { icon: Palette, name: "Palette" },
  { icon: Sparks, name: "Sparks" },
] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-border pb-12 last:border-b-0 last:pb-0">
      <h2 className="mb-6 text-xl">{title}</h2>
      {children}
    </section>
  );
}

function CodeLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <code className={`font-mono text-xs text-muted ${className}`}>
      {children}
    </code>
  );
}

function ShowcaseContent() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Tokens semánticos">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {semanticTokens.map(({ name, bg, text }) => (
            <div key={name} className="flex flex-col gap-2">
              <div
                className={`flex h-20 items-end rounded-lg border border-border p-3 ${bg}`}
              >
                <span className={`font-mono text-xs ${text}`}>{name}</span>
              </div>
              <CodeLabel>--{name}</CodeLabel>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Paletas personalizadas">
        <div className="flex flex-col gap-6">
          {customPalettes.map(({ name, label }) => (
            <div key={name} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-sm text-foreground capitalize">
                  {label}
                </span>
                <CodeLabel>{name}</CodeLabel>
              </div>
              <div className="flex overflow-hidden rounded-md border border-border">
                {paletteShades.map((shade) => (
                  <div
                    key={shade}
                    title={`${name}-${shade}`}
                    className="group relative h-10 min-w-0 flex-1"
                    style={{ backgroundColor: `var(--${name}-${shade})` }}
                  >
                    <span
                      className={`absolute inset-x-0 bottom-0.5 text-center font-mono text-[9px] opacity-0 transition-opacity group-hover:opacity-100 ${
                        shade >= 500 ? "text-white" : "text-black/70"
                      }`}
                    >
                      {shade}
                    </span>
                  </div>
                ))}
              </div>
              <CodeLabel>
                bg-{name}-{"{tono}"}
              </CodeLabel>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Tipografía">
        <div className="mb-10 flex flex-col gap-4">
          {fontFamilies.map(([token, label]) => (
            <div
              key={token}
              className="rounded-lg border border-border bg-surface px-5 py-4"
            >
              <p className={`${token} text-lg text-foreground`}>{label}</p>
              <CodeLabel className="mt-1 block">{token}</CodeLabel>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6">
          {fontSizes.map(([token, sample]) => (
            <div
              key={token}
              className="flex items-baseline justify-between gap-4 border-b border-border pb-4 last:border-b-0"
            >
              <p className={`${token} text-foreground`}>{sample}</p>
              <CodeLabel className="shrink-0">{token}</CodeLabel>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Iconos">
        <p className="mb-6 text-sm">
          Librería{" "}
          <a
            href="https://iconoir.com"
            target="_blank"
            rel="noreferrer"
            className="text-accent underline-offset-2 hover:underline"
          >
            Iconoir
          </a>{" "}
          via <CodeLabel>iconoir-react</CodeLabel>
        </p>

        <div className="mb-10 flex flex-wrap items-end gap-8">
          {[16, 20, 24, 32].map((size) => (
            <div key={size} className="flex flex-col items-center gap-2">
              <Sparks width={size} height={size} className="text-foreground" />
              <CodeLabel>{size}px</CodeLabel>
            </div>
          ))}
        </div>

        <div className="mb-10 flex flex-wrap gap-6">
          {(
            [
              ["text-foreground", "foreground"],
              ["text-muted", "muted"],
              ["text-accent", "accent"],
            ] as const
          ).map(([className, label]) => (
            <div key={label} className="flex items-center gap-2">
              <Palette className={className} />
              <CodeLabel>{label}</CodeLabel>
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
              <CodeLabel>{name}</CodeLabel>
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
  );
}

export default function DesignSystemShowcase() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <IconoirProvider iconProps={{ width: 20, height: 20, strokeWidth: 1.5 }}>
      {open && (
        <>
          <button
            type="button"
            aria-label="Cerrar design system"
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Design System"
            className="fixed bottom-24 right-6 z-50 flex max-h-[calc(100svh-7rem)] w-[min(100vw-3rem,42rem)] flex-col overflow-hidden rounded-xl border border-border bg-background shadow-2xl"
          >
            <div className="overflow-y-auto px-6 py-8">
              <header className="mb-12">
                <h1 className="text-4xl">Design System</h1>
                <p className="mt-3 text-lg">
                  Referencia visual de tokens de color y tipografía.
                </p>
              </header>
              <ShowcaseContent />
            </div>
          </div>
        </>
      )}

      <button
        type="button"
        aria-label={open ? "Cerrar design system" : "Abrir design system"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        {open ? (
          <Xmark width={24} height={24} />
        ) : (
          <Palette width={24} height={24} />
        )}
      </button>
    </IconoirProvider>
  );
}
