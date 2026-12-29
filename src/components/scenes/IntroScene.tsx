import { useI18n } from "../../i18n/useI18n";
import { ContactCard } from "../intro/ContactCard";
import { Reveal } from "../ui/Reveal";
import { Scene } from "../ui/Scene";

/** Intro - title card */
export function IntroScene() {
  const { dict } = useI18n();

  return (
    <Scene
      id="inicio"
      labelledBy="intro-title"
      className="bg-scene-intro pt-[clamp(48px,6vw,88px)] pb-(--scene-pad)"
      atmosphere={
        // Halo cálido detrás del retrato: luz, no forma
        <div
          aria-hidden="true"
          className="absolute top-[8%] -right-[6vw] z-0 aspect-square w-[min(46vw,560px)] bg-halo-orange max-sm:opacity-50"
        />
      }
    >
      <div className="grid grid-cols-[minmax(0,1fr)_352px] items-center gap-x-64 gap-y-48 max-md:grid-cols-1 max-md:gap-40">
        <div>
          <Reveal
            as="p"
            index={0}
            className="mb-12 text-xs font-semibold tracking-caps uppercase"
          >
            {dict.identity.kicker}
          </Reveal>
          <Reveal
            as="h1"
            index={1}
            id="intro-title"
            className="my-[1rem] font-display text-display-xl leading-[1.18] tracking-headline text-balance"
          >
            {dict.identity.headline}
          </Reveal>
          <Reveal
            as="p"
            index={2}
            className="mt-24 max-w-[36rem] text-lg leading-[1.5] text-pretty"
          >
            {dict.identity.lead}
          </Reveal>
        </div>

        <ContactCard index={3} />
      </div>
    </Scene>
  );
}
