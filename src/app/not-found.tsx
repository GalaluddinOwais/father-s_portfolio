import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-b from-medical-50 to-background px-6 text-center dark:from-navy-900">
      <p className="text-7xl font-bold text-medical-600 dark:text-medical-400">
        404
      </p>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
        <p className="max-w-md text-muted-foreground">
          The page you are looking for doesn’t exist or has been moved.
        </p>
      </div>
      <Button asChild size="lg">
        <Link href="/">
          <Home className="size-4" />
          Back to home
        </Link>
      </Button>
    </main>
  );
}
