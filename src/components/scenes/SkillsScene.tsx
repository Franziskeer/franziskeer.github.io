import { useI18n } from "../../i18n/useI18n";
import { SkillsBoard } from "../skills/SkillsBoard";
import { Scene } from "../ui/Scene";
import { SceneHead } from "../ui/SceneHead";

/** Habilidades - printed sheet */
export function SkillsScene() {
  const { dict } = useI18n();

  return (
    <Scene
      id="aptitudes"
      labelledBy="skills-title"
      className="bg-scene-skills py-(--scene-pad) text-ink"
      atmosphere={
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-screen-dots opacity-[0.16]"
        />
      }
    >
      <SceneHead
        id="skills-title"
        title={dict.skills.title}
        lead={dict.skills.lead}
        rule="bg-paper-light border-ink"
      />
      <SkillsBoard />
    </Scene>
  );
}
