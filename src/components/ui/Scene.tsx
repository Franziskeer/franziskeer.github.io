import type { ReactNode } from "react";

import { cn } from "../../lib/cn";

type SceneProps = {
  id: string;
  labelledBy: string;
  /** Fondo y capas de ambiente, por detrás del contenido */
  className?: string;
  atmosphere?: ReactNode;
  children: ReactNode;
};

/**
 * Un fotograma de la página: fondo propio, contenido a la medida del pliego y
 * lo que se salga por los lados recortado en el canto de la escena.
 */
export function Scene({
  id,
  labelledBy,
  className,
  atmosphere,
  children,
}: SceneProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative overflow-clip", className)}
    >
      {atmosphere}
      <div className="wrap">{children}</div>
    </section>
  );
}
