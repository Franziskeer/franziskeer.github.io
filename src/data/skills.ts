import type { SkillGroup } from "../i18n/types";
import raw from "./skills.json";

/** `featured` no es un grupo: es un corte transversal sobre los demás */
export type SkillFilter = "featured" | SkillGroup;

export type Skill = {
  name: string;
  group: SkillGroup;
  level: number;
  featured?: boolean;
};

export type SkillsData = {
  max: number;
  defaultFilter: SkillFilter;
  filters: readonly SkillFilter[];
  items: readonly Skill[];
};

/*
 * El JSON llega sin tipar más allá de sus valores literales, así que se afirma
 * la forma una sola vez, aquí. Los nombres de grupo tienen que existir en el
 * catálogo: `SkillGroup` sale de él.
 */
export const skills = raw as SkillsData;

export function matchesFilter(skill: Skill, filter: SkillFilter): boolean {
  return filter === "featured" ? Boolean(skill.featured) : skill.group === filter;
}

/** De más dominado a menos; a igual nivel manda el orden del archivo */
export function selectSkills(filter: SkillFilter): Skill[] {
  return skills.items
    .filter((skill) => matchesFilter(skill, filter))
    .sort((a, b) => b.level - a.level);
}
