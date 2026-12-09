import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import logoMark from "@/assets/logo-mark.webp";

interface LogoProps {
  className?: string;
  /** Use light text for dark backgrounds. */
  inverted?: boolean;
}

export function Logo({ className, inverted }: LogoProps) {
  return (
    <Link to="/" className={cn("group flex shrink-0 items-center gap-3", className)}>
      <img
        src={logoMark}
        alt=""
        width={40}
        height={40}
        decoding="async"
        className="h-10 w-10 rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-[-8deg] group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className={cn("text-[0.95rem] font-semibold tracking-tight", inverted ? "text-white" : "text-foreground")}>
          Masira <span className="serif-accent text-[1.05rem]">&amp;</span> CO
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-medium uppercase tracking-[0.22em]",
            inverted ? "text-white/60" : "text-muted-foreground",
          )}
        >
          Consulting Ltd
        </span>
      </span>
    </Link>
  );
}
