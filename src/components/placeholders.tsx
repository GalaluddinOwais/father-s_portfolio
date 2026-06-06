import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Visual placeholder for an unset image asset.
 * Swap for <Image> from next/image when real assets exist.
 */
export function ImagePlaceholder({
  label,
  className,
  ratio = "aspect-[4/3]",
}: {
  label: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-medical-300/70 bg-gradient-to-br from-medical-50 to-accent text-medical-700 dark:border-navy-600 dark:from-navy-800 dark:to-navy-900 dark:text-medical-300",
        ratio,
        className
      )}
    >
      <div className="flex flex-col items-center gap-2 p-4 text-center">
        <ImageIcon className="size-8 opacity-60" aria-hidden />
        <span className="max-w-[16rem] text-xs font-medium tracking-wide opacity-70">
          {label}
        </span>
      </div>
    </div>
  );
}

/** Compact placeholder for an institutional logo. */
export function LogoPlaceholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-medical-300 bg-white/70 p-2 text-center text-[9px] font-semibold leading-tight text-medical-700 shadow-sm backdrop-blur dark:border-navy-600 dark:bg-navy-800/70 dark:text-medical-300",
        className
      )}
    >
      {label}
    </div>
  );
}
