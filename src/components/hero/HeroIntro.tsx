export default function HeroIntro() {
  return (
    <div className="max-w-xl grid gap-2">
      <p className="uppercase">
        Hi, I&apos;m{' '}
        <span className="text-primary">Fran Piñero</span>{' '}
        <span aria-hidden className="text-2xl">👋</span>
      </p>

      <h1 className="text-4xl leading-relaxed">Software Engineer</h1>

      <p>
        I build the tools I wish already existed. Often powered by AI and always
        designed to feel good to use.
      </p>
    </div>
  )
}
