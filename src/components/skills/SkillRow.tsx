import type { CSSProperties } from "react";

import type { Skill } from "../../data/skills";
import { surface } from "../ui/surface";
import { SkillStars } from "./SkillStars";

export function SkillRow({
  skill,
  index,
  max,
  levelLabel,
}: {
  skill: Skill;
  index: number;
  max: number;
  levelLabel: (level: number) => string;
}) {
  const level = Math.min(max, Math.max(0, skill.level));

  return (
    <li
      style={
        {
          "--i": index,
          animationDelay: `calc(${index} * 40ms)`,
        } as CSSProperties
      }
      className={surface(
        "paperLight",
        "riseSoft",
        `group/skill flex min-h-[4.5rem] items-center justify-between gap-x-24 gap-y-16
         px-22 py-14 animate-cel-in max-sm:min-h-0 max-sm:px-16 max-sm:py-12`,
      )}
    >
      <span className="min-w-0 font-display text-display-xs leading-[1.15]">
        {skill.name}
      </span>
      <SkillStars level={level} max={max} label={levelLabel(level)} />
    </li>
  );
}
