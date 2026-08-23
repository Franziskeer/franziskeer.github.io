import { useEffect, type RefObject } from 'react'

const SCROLL_DURATION_MS = 900
const WHEEL_THRESHOLD = 10
const SWIPE_THRESHOLD = 48

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

function getSections(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-snap-section]'))
}

function getNearestIndex(container: HTMLElement, sections: HTMLElement[]) {
  const scrollTop = container.scrollTop

  let nearestIndex = 0
  let nearestDistance = Number.POSITIVE_INFINITY

  sections.forEach((section, index) => {
    const distance = Math.abs(section.offsetTop - scrollTop)
    if (distance < nearestDistance) {
      nearestDistance = distance
      nearestIndex = index
    }
  })

  return nearestIndex
}

export function useSmoothSnapScroll(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = reducedMotion ? 0 : SCROLL_DURATION_MS

    let sections = getSections(container)
    let currentIndex = getNearestIndex(container, sections)
    let isAnimating = false
    let animationFrame = 0

    const syncSections = () => {
      sections = getSections(container)
      currentIndex = Math.min(currentIndex, Math.max(sections.length - 1, 0))
    }

    const scrollToIndex = (index: number) => {
      syncSections()
      const targetIndex = Math.max(0, Math.min(index, sections.length - 1))
      if (targetIndex === currentIndex) return

      const target = sections[targetIndex]
      if (!target) return

      cancelAnimationFrame(animationFrame)
      isAnimating = true
      currentIndex = targetIndex

      const start = container.scrollTop
      const distance = target.offsetTop - start

      if (duration === 0 || Math.abs(distance) < 1) {
        container.scrollTop = target.offsetTop
        isAnimating = false
        return
      }

      const startTime = performance.now()

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        container.scrollTop = start + distance * easeOutCubic(progress)

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step)
        } else {
          container.scrollTop = target.offsetTop
          isAnimating = false
        }
      }

      animationFrame = requestAnimationFrame(step)
    }

    const goBy = (delta: number) => {
      if (isAnimating) return
      scrollToIndex(currentIndex + delta)
    }

    const onWheel = (event: WheelEvent) => {
      event.preventDefault()

      if (isAnimating || Math.abs(event.deltaY) < WHEEL_THRESHOLD) return
      goBy(event.deltaY > 0 ? 1 : -1)
    }

    let touchStartY = 0

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0
    }

    const onTouchEnd = (event: TouchEvent) => {
      if (isAnimating) return

      const touchEndY = event.changedTouches[0]?.clientY ?? touchStartY
      const delta = touchStartY - touchEndY

      if (Math.abs(delta) < SWIPE_THRESHOLD) return
      goBy(delta > 0 ? 1 : -1)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (isAnimating) return

      switch (event.key) {
        case 'ArrowDown':
        case 'PageDown':
          event.preventDefault()
          goBy(1)
          break
        case 'ArrowUp':
        case 'PageUp':
          event.preventDefault()
          goBy(-1)
          break
        case 'Home':
          event.preventDefault()
          scrollToIndex(0)
          break
        case 'End':
          event.preventDefault()
          scrollToIndex(sections.length - 1)
          break
        default:
          break
      }
    }

    container.addEventListener('wheel', onWheel, { passive: false })
    container.addEventListener('touchstart', onTouchStart, { passive: true })
    container.addEventListener('touchend', onTouchEnd, { passive: true })
    container.addEventListener('keydown', onKeyDown)
    container.setAttribute('tabindex', '0')

    return () => {
      cancelAnimationFrame(animationFrame)
      container.removeEventListener('wheel', onWheel)
      container.removeEventListener('touchstart', onTouchStart)
      container.removeEventListener('touchend', onTouchEnd)
      container.removeEventListener('keydown', onKeyDown)
    }
  }, [containerRef])
}
