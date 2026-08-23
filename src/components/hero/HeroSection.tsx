import SnapSection from '../layout/SnapSection'
import ContactCard from './ContactCard'
import HeroIntro from './HeroIntro'
import InkStains from './InkStains'

export default function HeroSection() {
  return (
    <SnapSection id="hero" className="relative bg-background">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <InkStains />
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh max-w-6xl items-center px-6 py-20 lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10">
          <HeroIntro />

          <div className="flex justify-center pt-8 lg:justify-end lg:pr-4 lg:pt-0">
            <ContactCard />
          </div>
        </div>
      </div>
    </SnapSection>
  )
}
