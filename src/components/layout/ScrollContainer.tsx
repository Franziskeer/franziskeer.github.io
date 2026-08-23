import { useRef, type ReactNode } from 'react'
import { useSmoothSnapScroll } from '../../hooks/useSmoothSnapScroll'

type ScrollContainerProps = {
  children: ReactNode
}

export default function ScrollContainer({ children }: ScrollContainerProps) {
  const containerRef = useRef<HTMLElement>(null)
  useSmoothSnapScroll(containerRef)

  return (
    <main
      ref={containerRef}
      className="h-svh overflow-y-auto overscroll-y-contain outline-none"
    >
      {children}
    </main>
  )
}
