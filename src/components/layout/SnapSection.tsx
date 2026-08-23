import type { ReactNode } from 'react'

type SnapSectionProps = {
  id?: string
  className?: string
  children: ReactNode
}

export default function SnapSection({ id, className = '', children }: SnapSectionProps) {
  return (
    <section
      id={id}
      data-snap-section
      className={`min-h-svh ${className}`}
    >
      {children}
    </section>
  )
}
