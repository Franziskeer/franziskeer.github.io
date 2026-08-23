import SnapSection from '../layout/SnapSection'

export default function TrayectoriaSection() {
  return (
    <SnapSection id="trayectoria" className="bg-inverse text-inverse-foreground">
      <div className="mx-auto flex min-h-svh max-w-6xl flex-col px-6 py-20 lg:px-10">
        <h2 className="text-4xl sm:text-5xl">Trayectoria</h2>

        <p className="mt-6 max-w-2xl text-lg text-muted">
          Experiencia profesional, formación y hitos — contenido próximamente.
        </p>
      </div>
    </SnapSection>
  )
}
