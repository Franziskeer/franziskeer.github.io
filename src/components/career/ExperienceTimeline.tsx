import { useTranslation } from 'react-i18next'
import { experienceOrder, type ExperienceId } from '../../data/experiences'

function ExperienceEntry({ id }: { id: ExperienceId }) {
  const { t } = useTranslation()
  const kind = t(`experiences.${id}.kind`) as 'experience' | 'project'
  const highlights = t(`experiences.${id}.highlights`, {
    returnObjects: true,
  }) as string[]

  return (
    <article className="relative border-l border-gray-700 pl-4 pb-10 last:pb-0 sm:pl-6 sm:pb-12">
      <span
        aria-hidden
        className="absolute -left-1 top-1.5 size-2 rounded-full bg-primary"
      />

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <time className="text-xs text-muted sm:text-sm">
          {t(`experiences.${id}.period`)}
        </time>
        <span className="rounded-full border border-gray-700 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-normal text-muted sm:px-2.5 sm:text-xs">
          {t(`experiences.labels.${kind}`)}
        </span>
      </div>

      <h2 className="mt-2 text-xl sm:text-2xl">{t(`experiences.${id}.role`)}</h2>

      <p className="mt-1 text-base text-primary-300 sm:text-lg">
        {t(`experiences.${id}.company`)}
      </p>

      <ul className="mt-3 grid gap-2 text-sm text-muted sm:mt-4 sm:text-base">
        {highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2">
            <span aria-hidden className="text-primary">
              ·
            </span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function ExperienceTimeline() {
  return (
    <div className="max-w-3xl pb-6 sm:pb-8">
      {experienceOrder.map((id) => (
        <ExperienceEntry key={id} id={id} />
      ))}
    </div>
  )
}
