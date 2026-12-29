import type { CSSProperties } from "react";

import { cn } from "../../lib/cn";

const size = "w-[clamp(1.75rem,3.4vw,2.25rem)] h-[clamp(1.75rem,3.4vw,2.25rem)]";

export function SkillStars({
  level,
  max,
  label,
}: {
  level: number;
  max: number;
  label: string;
}) {
  return (
    <span
      role="img"
      aria-label={label}
      className="flex shrink-0 items-center gap-[0.35rem]"
    >
      {Array.from({ length: max }, (_, index) => {
        const on = index < level;

        return (
          <svg
            key={index}
            viewBox="0 0 32 32"
            aria-hidden="true"
            style={{ "--s": index } as CSSProperties}
            className={cn(
              "skill-star overflow-visible",
              size,
              on && "group-hover/skill:skill-star-lift",
            )}
          >
            <path
              d="M16 4.7 L20.2 11.02 L27.51 13.06 L22.8 19.01 L23.11 26.59 L16 23.95 L8.89 26.59 L9.2 19.01 L4.49 13.06 L11.8 11.02 Z"
              className={cn(
                "stroke-ink [stroke-width:2.6] [stroke-linejoin:round] [stroke-linecap:round]",
                on ? "fill-orange" : "fill-paper",
              )}
            />
            <ellipse
              cx="12.4"
              cy="13.2"
              rx="3.1"
              ry="2.15"
              transform="rotate(-28 12.4 13.2)"
              className={cn("fill-paper-light", on ? "opacity-100" : "opacity-0")}
            />
          </svg>
        );
      })}
    </span>
  );
}
