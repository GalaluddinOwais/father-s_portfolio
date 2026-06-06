import { Microscope } from "lucide-react";

/** Professional full-screen loading state. */
export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background">
      <div className="relative">
        <span className="absolute inset-0 animate-ping rounded-2xl bg-medical-400/40" />
        <span className="relative flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-500 to-medical-700 text-white shadow-lg">
          <Microscope className="size-8" />
        </span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <div className="h-1.5 w-40 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 animate-[shimmer_1.2s_infinite] rounded-full bg-medical-600" />
        </div>
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    </div>
  );
}
