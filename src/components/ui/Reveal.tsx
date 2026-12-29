import type { ComponentPropsWithoutRef, CSSProperties, ElementType } from "react";

import { useReveal } from "../../hooks/useReveal";
import { cn } from "../../lib/cn";

type RevealProps<T extends ElementType> = {
  as?: T;
  /** Puesto en la cascada: cada paso retrasa la entrada un `--step` */
  index?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "ref">;

/**
 * Entra en escena una vez, al pasar por delante. Envuelve al propio elemento
 * en lugar de añadir un contenedor, para no romper rejillas.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  index = 0,
  className,
  style,
  ...rest
}: RevealProps<T>) {
  const Component = (as ?? "div") as ElementType;
  const { ref, isIn } = useReveal<HTMLElement>();

  return (
    <Component
      ref={ref}
      className={cn("reveal", isIn && "is-in", className)}
      style={{ "--i": index, ...style } as CSSProperties}
      {...rest}
    />
  );
}
