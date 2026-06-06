import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Decorative full-bleed laboratory background with a readability overlay.
 * Use only on sections designed for it (dark bands / hero) — not behind body
 * cards. Swap the image path in one place here.
 */
export function SectionBackground({
  variant = "dark",
  className,
  priority = false,
}: {
  /** "dark" = strong navy overlay for light text · "light" = soft tint for dark text */
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <Image
        src="/wallpaper.png"
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      {/* Readability overlay — kept light so the photo stays visible */}
      <div
        className={cn(
          "absolute inset-0",
          variant === "dark"
            ? "bg-navy-900/55 dark:bg-navy-950/65"
            : "bg-background/45 dark:bg-navy-950/55"
        )}
      />
    </div>
  );
}
