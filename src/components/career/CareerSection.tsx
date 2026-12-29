import { useTranslation } from 'react-i18next'
import SnapSection from '../layout/SnapSection'
import ExperienceTimeline from './ExperienceTimeline'

export default function CareerSection() {
  const { t } = useTranslation()

  return (
    <SnapSection
      id="trayectoria"
      className="overflow-hidden bg-inverse text-inverse-foreground"
    >
      <div className="mx-auto flex h-full max-w-6xl flex-col px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[calc(env(safe-area-inset-top)+3.75rem)] sm:px-6 lg:px-10 lg:py-20 lg:pt-20">
        <h1 className="shrink-0 text-3xl sm:text-4xl lg:text-5xl">
          {t('experiences.title')}
        </h1>

        <div className="scrollbar-hidden mt-5 min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-y-contain scroll-smooth sm:mt-8 lg:mt-10">
          <ExperienceTimeline />
        </div>
      </div>
    </SnapSection>
  )
}
