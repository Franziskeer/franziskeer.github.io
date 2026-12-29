import type { ComponentPropsWithoutRef } from "react";

import { cn } from "../../lib/cn";

/** Píldora con sombra dura: se levanta al pasar y se hunde al pulsar */
export function Button({
  className,
  ...rest
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className={cn(
        "inline-flex min-w-[9.5rem] items-center justify-center rounded-full border-line border-ink px-[1.45rem] py-[0.8rem]",
        "bg-orange text-sm leading-[1.2] font-semibold whitespace-nowrap text-paper-light",
        "shadow-btn transition-[background-color,box-shadow,translate] duration-(--dur-tap) ease-ink",
        "hover:-translate-x-2 hover:-translate-y-3 hover:bg-ink hover:shadow-btn-lift",
        "active:translate-x-1 active:translate-y-2 active:shadow-btn-tap",
        className,
      )}
      {...rest}
    />
  );
}
