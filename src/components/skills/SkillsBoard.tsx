import { useMemo, useState } from "react";

import { selectSkills, skills, type SkillFilter } from "../../data/skills";
import { useI18n } from "../../i18n/useI18n";
import { Reveal } from "../ui/Reveal";
import { SkillFilters } from "./SkillFilters";
import { SkillRow } from "./SkillRow";

/** El filtro y la lista entran después del titular y su frase de apoyo */
const CASCADE_OFFSET = 2;

export function SkillsBoard() {
  const { dict, lang } = useI18n();
  const [view, setView] = useState<SkillFilter>(skills.defaultFilter);
  const items = useMemo(() => selectSkills(view), [view]);

  const levelLabel = (level: number) =>
    dict.skills.level
      .replace("{level}", String(level))
      .replace("{max}", String(skills.max));

  return (
    <div>
      <Reveal index={CASCADE_OFFSET}>
        <SkillFilters view={view} onChange={setView} className="mb-24" />
      </Reveal>

      <Reveal
        as="ul"
        index={CASCADE_OFFSET + 1}
        className="flex flex-col gap-10"
      >
        {items.map((skill, index) => (
          /*
           * La clave lleva el filtro y el idioma: al cambiar cualquiera de los
           * dos las filas se rehacen y la cascada de entrada vuelve a correr,
           * que es lo que hace legible el cambio de lista.
           */
          <SkillRow
            key={`${view}-${lang}-${skill.name}`}
            skill={skill}
            index={index}
            max={skills.max}
            levelLabel={levelLabel}
          />
        ))}
      </Reveal>
    </div>
  );
}
