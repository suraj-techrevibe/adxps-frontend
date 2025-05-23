"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <body>
        <main className="w-full min-h-screen flex flex-col justify-center items-center gap-2">
          <h2 className="text-2xl font-bold text-foreground">
            Something went wrong!
          </h2>
          <Button onClick={reset}>Try again</Button>
        </main>
      </body>
    </html>
  );
}
