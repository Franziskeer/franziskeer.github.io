import { useTranslation } from 'react-i18next'

export default function HeroIntro() {
  const { t } = useTranslation()

  return (
    <div className="relative z-10 mx-auto w-full max-w-xl shrink-0 grid gap-2 text-center sm:gap-3 md:mx-0 md:gap-4 md:text-left">
      <p className="text-sm uppercase md:text-base">
        {t('hero.greeting')}{' '}
        <span className="text-primary">{t('hero.name')}</span>
      </p>

      <h1 className="text-[clamp(1.875rem,7vw,3.5rem)] leading-tight">
        {t('hero.role')}
      </h1>

      <p className="text-base leading-relaxed text-balance md:text-lg">
        {t('hero.lede')}
      </p>
    </div>
  )
}
