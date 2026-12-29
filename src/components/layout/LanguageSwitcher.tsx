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
      className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-[max(0.75rem,env(safe-area-inset-right))] z-30 flex gap-0.5 rounded-full border border-border bg-background/90 p-0.5 shadow-sm backdrop-blur-sm sm:top-6 sm:right-6 sm:gap-1 sm:p-1"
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
            className={`min-h-9 min-w-9 rounded-full px-2.5 text-xs font-medium transition-colors duration-300 sm:min-h-0 sm:min-w-0 sm:px-3 sm:py-1.5 ${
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
