import { useEffect, type RefObject } from 'react'

const SCROLL_DURATION_MS = 1000
const SCROLL_DURATION_MOBILE_MS = 850
const WHEEL_THRESHOLD = 8
const SWIPE_THRESHOLD = 56

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}

function getSections(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-snap-section]'))
}

function getSectionTop(section: HTMLElement) {
  return section.offsetTop
}

function getVisibleSectionIndex(
  container: HTMLElement,
  sections: HTMLElement[],
) {
  const marker = container.scrollTop + container.clientHeight * 0.35

  let index = 0
  for (let i = 0; i < sections.length; i++) {
    if (getSectionTop(sections[i]) <= marker) index = i
  }

  return index
}

function findNestedScroller(start: EventTarget | null, stop: HTMLElement) {
  let el = start instanceof HTMLElement ? start : null

  while (el && el !== stop) {
    const { overflowY } = getComputedStyle(el)
    const canScroll =
      (overflowY === 'auto' || overflowY === 'scroll') &&
      el.scrollHeight > el.clientHeight + 1

    if (canScroll) return el
    el = el.parentElement
  }

  return null
}

function canScrollFurther(el: HTMLElement, direction: 1 | -1) {
  if (direction > 0) {
    return el.scrollTop + el.clientHeight < el.scrollHeight - 1
  }

  return el.scrollTop > 1
}

function isCoarsePointer() {
  return window.matchMedia('(pointer: coarse)').matches
}

export function usePortfolioScroll(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const duration = reducedMotion
      ? 0
      : isCoarsePointer()
        ? SCROLL_DURATION_MOBILE_MS
        : SCROLL_DURATION_MS

    let sections = getSections(container)
    let currentIndex = getVisibleSectionIndex(container, sections)
    let isAnimating = false
    let animationFrame = 0
    let wheelAccumulator = 0
    let wheelResetTimer = 0
    let touchStartY = 0
    let touchNestedScroller: HTMLElement | null = null
    let touchStartNestedScrollTop = 0

    const syncSections = () => {
      sections = getSections(container)
      currentIndex = Math.min(currentIndex, Math.max(sections.length - 1, 0))
    }

    const scrollToIndex = (index: number) => {
      syncSections()
      const targetIndex = Math.max(0, Math.min(index, sections.length - 1))
      const target = sections[targetIndex]
      if (!target || targetIndex === currentIndex) return

      cancelAnimationFrame(animationFrame)
      isAnimating = true
      currentIndex = targetIndex

      const start = container.scrollTop
      const distance = getSectionTop(target) - start

      if (duration === 0 || Math.abs(distance) < 1) {
        container.scrollTop = getSectionTop(target)
        isAnimating = false
        return
      }

      const startTime = performance.now()

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        container.scrollTop = start + distance * easeInOutCubic(progress)

        if (progress < 1) {
          animationFrame = requestAnimationFrame(step)
        } else {
          container.scrollTop = getSectionTop(target)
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
      const direction = event.deltaY > 0 ? 1 : -1
      const nested = findNestedScroller(event.target, container)

      if (nested && canScrollFurther(nested, direction)) {
        wheelAccumulator = 0
        return
      }

      event.preventDefault()

      if (isAnimating) return

      wheelAccumulator += event.deltaY
      window.clearTimeout(wheelResetTimer)
      wheelResetTimer = window.setTimeout(() => {
        wheelAccumulator = 0
      }, 120)

      if (Math.abs(wheelAccumulator) < WHEEL_THRESHOLD) return

      wheelAccumulator = 0
      goBy(direction)
    }

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0
      touchNestedScroller = findNestedScroller(event.target, container)
      touchStartNestedScrollTop = touchNestedScroller?.scrollTop ?? 0
    }

    const onTouchEnd = (event: TouchEvent) => {
      if (isAnimating) return

      const touchEndY = event.changedTouches[0]?.clientY ?? touchStartY
      const delta = touchStartY - touchEndY

      if (Math.abs(delta) < SWIPE_THRESHOLD) return

      const direction = delta > 0 ? 1 : -1

      if (touchNestedScroller) {
        const nestedScrolled =
          Math.abs(touchNestedScroller.scrollTop - touchStartNestedScrollTop) > 8

        if (nestedScrolled || canScrollFurther(touchNestedScroller, direction)) {
          return
        }
      }

      goBy(direction)
    }

    const onScroll = () => {
      if (isAnimating) return
      currentIndex = getVisibleSectionIndex(container, sections)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const isArrow =
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'PageDown' ||
        event.key === 'PageUp'

      if (isArrow) {
        const direction =
          event.key === 'ArrowDown' || event.key === 'PageDown' ? 1 : -1
        const nested = findNestedScroller(event.target, container)

        if (nested && canScrollFurther(nested, direction)) return
      }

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
    container.addEventListener('scroll', onScroll, { passive: true })
    container.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.clearTimeout(wheelResetTimer)
      container.removeEventListener('wheel', onWheel)
      container.removeEventListener('touchstart', onTouchStart)
      container.removeEventListener('touchend', onTouchEnd)
      container.removeEventListener('scroll', onScroll)
      container.removeEventListener('keydown', onKeyDown)
    }
  }, [containerRef])
}
