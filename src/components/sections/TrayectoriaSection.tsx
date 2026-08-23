import { useTranslation } from 'react-i18next'
import SnapSection from '../layout/SnapSection'

export default function TrayectoriaSection() {
  const { t } = useTranslation()

  return (
    <SnapSection id="trayectoria" className="bg-inverse text-inverse-foreground">
      <div className="mx-auto flex min-h-svh max-w-6xl flex-col px-6 py-20 lg:px-10">
        <h2 className="text-4xl sm:text-5xl">{t('trayectoria.title')}</h2>

        <p className="mt-6 max-w-2xl text-lg text-muted">
          {t('trayectoria.placeholder')}
        </p>
      </div>
    </SnapSection>
  )
}
