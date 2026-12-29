export default function InkStains() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <img
        src="/ink-stain-2.png"
        alt=""
        draggable={false}
        className="absolute bottom-0 left-0 h-auto max-w-none w-150 -rotate-60 translate-x-[-25%] translate-y-[30%] select-none lg:w-250 lg:translate-x-[-35%]"
      />
      <img
        src="/ink-stain-1.png"
        alt=""
        draggable={false}
        className="absolute right-0 top-0 h-auto max-w-none w-100 translate-x-[50%] translate-y-[-30%] select-none lg:w-200 lg:translate-x-[40%]"
      />
    </div>
  )
}
