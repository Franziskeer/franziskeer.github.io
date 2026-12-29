import { Rail } from "./components/layout/Rail";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";
import { SkipLink } from "./components/layout/SkipLink";
import { IntroScene } from "./components/scenes/IntroScene";
import { OffScene } from "./components/scenes/OffScene";
import { PathScene } from "./components/scenes/PathScene";
import { SkillsScene } from "./components/scenes/SkillsScene";
import { WorkScene } from "./components/scenes/WorkScene";
import { useSectionTracker } from "./hooks/useSectionTracker";
import { useStuck } from "./hooks/useStuck";
import { LangProvider } from "./i18n/LangProvider";
import { useI18n } from "./i18n/useI18n";
import { cn } from "./lib/cn";
import { sections } from "./site.config";

const CONTENT_ID = "contenido";

export function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}

function Page() {
  const { swapping } = useI18n();
  const { ref: sentinel, stuck } = useStuck<HTMLDivElement>();
  const sectionState = useSectionTracker(sections);

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="absolute top-0 h-1 w-1" />

      <SkipLink target={CONTENT_ID} />
      <SiteHeader stuck={stuck} contentId={CONTENT_ID} />

      {/* El índice no vive en la barra: vive en el canto del pliego */}
      <Rail {...sectionState} />

      <main
        id={CONTENT_ID}
        className={cn(
          "transition-opacity duration-(--dur-tint) ease-ink",
          // El cuerpo parpadea al cambiar de idioma, sin cortar la página entera
          swapping && "opacity-15",
        )}
      >
        <IntroScene />
        <PathScene />
        <WorkScene />
        <SkillsScene />
        <OffScene />
      </main>

      <SiteFooter />
    </>
  );
}
