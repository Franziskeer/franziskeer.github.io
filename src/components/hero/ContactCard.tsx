import { Mail, MapPin } from 'iconoir-react'
import { useTranslation } from 'react-i18next'

const EMAIL = 'franpial98@gmail.com'

export default function ContactCard() {
  const { t } = useTranslation()

  return (
    <div className="relative bg-primary rounded-xl -rotate-6 shadow-hose hover:-rotate-2 hover:shadow-hose-darker transition-all duration-500 w-85 h-100">
      <img
        src="/portrait.png"
        alt={t('contact.portraitAlt')}
        className="rounded-b-xl absolute bottom-0 left-0"
      />

      <div className="bg-inverse text-inverse-foreground rounded-b-xl absolute bottom-0 left-0 w-full px-4 py-2 grid gap-4">
        <h2 className="text-3xl">{t('contact.title')}</h2>
        <div className="grid gap-2">
          <small className="flex items-center gap-2">
            <Mail /> {EMAIL}
          </small>
          <small className="flex items-center gap-2">
            <MapPin /> {t('contact.location')}
          </small>
        </div>
        <a href={`mailto:${EMAIL}`} className="button">
          {t('contact.emailCta')}
        </a>
      </div>
    </div>
  )
}
