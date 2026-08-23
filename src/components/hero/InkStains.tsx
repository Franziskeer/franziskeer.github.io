export default function InkStains() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <img
        src="/ink-stain-2.png"
        alt=""
        draggable={false}
        className="absolute bottom-0 left-0 h-auto max-w-none w-150 lg:w-250 -rotate-60 translate-x-[-45%] translate-y-[30%] lg:translate-x-[-35%] select-none"
      />
      <img
        src="/ink-stain-1.png"
        alt=""
        draggable={false}
        className="absolute right-0 top-0 h-auto max-w-none w-100 lg:w-200 translate-x-[50%] translate-y-[-30%] lg:translate-x-[40%] select-none"
      />
    </div>
  )
}
