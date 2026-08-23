import { useTranslation } from 'react-i18next'
import {
  supportedLanguages,
  type SupportedLanguage,
} from '../../i18n'

const languageLabels: Record<SupportedLanguage, string> = {
  en: 'English',
  es: 'Español',
}

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const activeLanguage =
    (i18n.resolvedLanguage as SupportedLanguage | undefined) ?? 'en'

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className="fixed top-6 right-6 z-30 flex gap-1 rounded-full border border-border bg-background/80 p-1 backdrop-blur-sm"
    >
      {supportedLanguages.map((language) => {
        const isActive = activeLanguage.startsWith(language)

        return (
          <button
            key={language}
            type="button"
            onClick={() => void i18n.changeLanguage(language)}
            aria-current={isActive ? 'true' : undefined}
            aria-label={t('language.switchTo', {
              language: languageLabels[language],
            })}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted hover:text-foreground'
            }`}
          >
            {t(`language.${language}`)}
          </button>
        )
      })}
    </div>
  )
}
