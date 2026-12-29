import { pathStages } from "../../data/path";
import { useI18n } from "../../i18n/useI18n";
import { cn } from "../../lib/cn";
import { Reveal } from "../ui/Reveal";
import { Scene } from "../ui/Scene";
import { SceneHead } from "../ui/SceneHead";
import { surface } from "../ui/surface";

/** Los cels de la trayectoria empiezan tras el titular y su frase de apoyo */
const CASCADE_OFFSET = 2;

/** Trayectoria - ink reel */
export function PathScene() {
  const { dict } = useI18n();

  return (
    <Scene
      id="trayectoria"
      labelledBy="trajectory-title"
      className="bg-scene-path py-(--scene-pad) text-paper-light"
    >
      <SceneHead
        id="trajectory-title"
        title={dict.trajectory.title}
        lead={dict.trajectory.lead}
        rule="bg-orange border-paper-light"
      />

      <ol className="grid grid-cols-3 max-md:grid-cols-1 max-md:gap-16">
        {pathStages.map((stage, index) => {
          const copy = dict.trajectory[stage.key];

          return (
            <Reveal
              key={stage.key}
              as="li"
              index={index + CASCADE_OFFSET}
              className={cn(
                surface(stage.tone, "grow"),
                "relative z-0 px-26 pt-28 pb-32 hover:z-2",
                // Los fotogramas se solapan, como cuadros de una misma tira
                index > 0 && "-ml-18 max-md:ml-0",
                stage.tone === "orange" && "z-1",
              )}
            >
              <p className="font-display text-display-sm leading-[1.15]">
                {copy.year}
              </p>
              <p className="mt-8 mb-14 text-xs font-semibold tracking-caps-tight uppercase opacity-75">
                {copy.place}
              </p>
              <h3 className="mb-10 text-md leading-[1.3] font-semibold">
                {copy.heading}
              </h3>
              {copy.body.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className={cn(
                    "text-sm leading-[1.5] text-pretty",
                    paragraphIndex > 0 && "mt-[0.9em]",
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          );
        })}
      </ol>
    </Scene>
  );
}
