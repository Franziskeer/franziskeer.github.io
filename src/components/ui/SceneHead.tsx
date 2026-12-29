import { useReveal } from "../../hooks/useReveal";
import { cn } from "../../lib/cn";
import { Reveal } from "./Reveal";

type SceneHeadProps = {
  id: string;
  title: string;
  lead: string;
  /** Colores de la cápsula, que cambia con el fondo de cada escena */
  rule?: string;
  className?: string;
  leadClassName?: string;
};

/**
 * Titular de escena. La cápsula se desenrolla cuando el titular entra en
 * cuadro, así que comparte con él el mismo disparador.
 */
export function SceneHead({
  id,
  title,
  lead,
  rule = "bg-orange border-ink",
  className,
  leadClassName,
}: SceneHeadProps) {
  const { ref, isIn } = useReveal<HTMLHeadingElement>();

  return (
    <header className={cn("mb-[clamp(2rem,4vw,3.25rem)] max-w-[40rem]", className)}>
      <h2
        ref={ref}
        id={id}
        className={cn(
          "reveal pb-32 font-display text-display-lg leading-[1.12] tracking-title text-balance",
          isIn && "is-in",
        )}
      >
        {title}
        <span
          aria-hidden="true"
          className={cn(
            "mt-18 block h-10 w-88 origin-left rounded-full border-line",
            "scale-x-0 transition-transform duration-(--dur-enter) ease-ink delay-[160ms]",
            isIn && "scale-x-100",
            rule,
          )}
        />
      </h2>
      <Reveal
        as="p"
        index={1}
        className={cn("text-md leading-[1.55] text-pretty", leadClassName)}
      >
        {lead}
      </Reveal>
    </header>
  );
}
