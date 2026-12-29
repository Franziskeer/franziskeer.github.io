import { Mail, MapPin } from 'iconoir-react'
import { useTranslation } from 'react-i18next'

const EMAIL = 'franpial98@gmail.com'

export default function ContactCard() {
  const { t } = useTranslation()

  return (
    <div className="relative mx-auto aspect-17/20 w-[min(65vw,21.25rem)] rounded-xl bg-primary shadow-hose transition-all duration-500 active:scale-[0.98] md:aspect-auto md:h-100 md:w-85 md:-rotate-6 md:hover:-rotate-2 md:hover:shadow-hose-darker">
      <img
        src="/portrait.png"
        alt={t('contact.portraitAlt')}
        className="absolute bottom-0 left-0 rounded-b-xl"
      />

      <div className="absolute bottom-0 left-0 grid w-full gap-3 rounded-b-xl bg-inverse px-4 py-3 text-inverse-foreground md:gap-4 md:py-4">
        <h2 className="text-2xl md:text-3xl">{t('contact.title')}</h2>
        <div className="grid gap-2 text-sm">
          <small className="flex min-w-0 items-center gap-2">
            <Mail className="shrink-0" />
            <span className="truncate">{EMAIL}</span>
          </small>
          <small className="flex items-center gap-2">
            <MapPin className="shrink-0" />
            {t('contact.location')}
          </small>
        </div>
        <a href={`mailto:${EMAIL}`} className="button">
          {t('contact.emailCta')}
        </a>
      </div>
    </div>
  )
}
