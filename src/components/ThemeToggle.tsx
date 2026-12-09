import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Stateless theme switch: the <html class="dark"> flag (set before first paint
 * by the inline script in index.html) is the source of truth, and CSS decides
 * which icon shows — so server-rendered HTML always matches the client.
 */
const toggleTheme = () => {
  const root = document.documentElement;
  const dark = !root.classList.contains("dark");
  root.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* storage may be unavailable (private mode) */
  }
};

export function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-muted hover:text-foreground",
        className,
      )}
    >
      <Moon className="h-[18px] w-[18px] transition-transform duration-500 ease-out-expo dark:-rotate-90 dark:scale-0" />
      <Sun className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-transform duration-500 ease-out-expo dark:rotate-0 dark:scale-100" />
    </button>
  );
}
