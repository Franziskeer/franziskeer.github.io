import { NavArrowDown } from 'iconoir-react'
import { useTranslation } from 'react-i18next'

export default function ScrollHint() {
  const { t } = useTranslation()

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 flex flex-col items-center gap-0.5 text-muted lg:hidden"
    >
      <span className="text-[0.65rem] uppercase tracking-wide">{t('scroll.hint')}</span>
      <NavArrowDown className="animate-bounce" width={16} height={16} />
    </div>
  )
}
