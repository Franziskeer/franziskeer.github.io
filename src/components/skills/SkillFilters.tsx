import type { SkillFilter } from "../../data/skills";
import { skills } from "../../data/skills";
import { useI18n } from "../../i18n/useI18n";
import { surface } from "../ui/surface";

export function SkillFilters({
  view,
  onChange,
  className,
}: {
  view: SkillFilter;
  onChange: (filter: SkillFilter) => void;
  className?: string;
}) {
  const { dict } = useI18n();

  const label = (filter: SkillFilter) =>
    filter === "featured"
      ? dict.skills.filter.featured
      : dict.skills.groups[filter];

  return (
    <div
      role="group"
      aria-labelledby="stack-filter-label"
      className={surface(
        "paperLight",
        "none",
        `flex w-fit max-w-full flex-wrap gap-x-4 gap-y-6 rounded-full px-8 py-6
         max-sm:w-full max-sm:rounded-panel ${className ?? ""}`,
      )}
    >
      <p id="stack-filter-label" className="sr-only">
        {dict.skills.filter.label}
      </p>
      {skills.filters.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={filter === view}
          onClick={() => onChange(filter)}
          className="cursor-pointer rounded-full px-14 py-8 text-xs leading-[1.2] font-normal text-ink transition-[background-color,color] duration-(--dur-nav) ease-ink hover:bg-ink/10 aria-pressed:bg-ink aria-pressed:font-semibold aria-pressed:text-paper-light"
        >
          {label(filter)}
        </button>
      ))}
    </div>
  );
}
