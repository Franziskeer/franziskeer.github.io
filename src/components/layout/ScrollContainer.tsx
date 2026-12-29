import { useRef, type ReactNode } from 'react'
import { usePortfolioScroll } from '../../hooks/usePortfolioScroll'

type ScrollContainerProps = {
  children: ReactNode
}

export default function ScrollContainer({ children }: ScrollContainerProps) {
  const containerRef = useRef<HTMLElement>(null)
  usePortfolioScroll(containerRef)

  return (
    <main
      ref={containerRef}
      tabIndex={0}
      className="scrollbar-hidden h-svh overflow-y-auto overscroll-y-contain outline-none"
    >
      {children}
    </main>
  )
}
