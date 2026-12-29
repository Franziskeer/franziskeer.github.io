import SnapSection from '../layout/SnapSection'
import ScrollHint from '../layout/ScrollHint'
import ContactCard from './ContactCard'
import HeroIntro from './HeroIntro'
import InkStains from './InkStains'

export default function HeroSection() {
  return (
    <SnapSection id="hero" className="relative overflow-hidden bg-background">
      <InkStains />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-around gap-6 px-5 pt-[calc(env(safe-area-inset-top)+3.25rem)] pb-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] sm:gap-8 sm:px-6 md:flex-row md:items-center md:justify-center md:gap-10 md:px-10 md:py-20">
        <HeroIntro />

        <div className="relative z-10 flex shrink-0 justify-center md:flex-1 md:justify-end md:pr-2">
          <ContactCard />
        </div>
      </div>

      <ScrollHint />
    </SnapSection>
  )
}
