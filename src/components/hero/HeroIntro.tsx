import { useTranslation } from 'react-i18next'

export default function HeroIntro() {
  const { t } = useTranslation()

  return (
    <div className="grid gap-4">
      <p className="uppercase">
        {t('hero.greeting')}{' '}
        <span className="text-primary">{t('hero.name')}</span>
      </p>

      <h1 className="text-4xl leading-tight">{t('hero.role')}</h1>

      <p>{t('hero.lede')}</p>
    </div>
  )
}
