import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

export default function useDocumentLanguage() {
  const { i18n, t } = useTranslation()

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage ?? 'en'
    document.title = t('meta.title')
  }, [i18n.resolvedLanguage, t])
}
