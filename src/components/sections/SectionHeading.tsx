import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  /** Light text for ink backgrounds. */
  inverted?: boolean;
  className?: string;
  /** Optional element rendered to the right of the heading on wide screens. */
  aside?: ReactNode;
}

export function SectionHeading({ eyebrow, title, description, align = "left", inverted, className, aside }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal
      className={cn(
        "mb-14 md:mb-16",
        centered ? "mx-auto max-w-2xl text-center" : aside && "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn(!centered && "max-w-2xl")}>
        <p className={cn("eyebrow", inverted && "eyebrow-light", centered && "justify-center")}>{eyebrow}</p>
        <h2 className={cn("mt-5 text-display-md font-semibold", inverted ? "text-white" : "text-foreground")}>{title}</h2>
        {description && (
          <p className={cn("mt-5 text-lg leading-relaxed", inverted ? "text-white/65" : "text-muted-foreground")}>
            {description}
          </p>
        )}
      </div>
      {aside && !centered && <div className="shrink-0">{aside}</div>}
    </Reveal>
  );
}
