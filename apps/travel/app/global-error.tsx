"use client";

import { useEffect } from "react";
import { startTransition } from "react";
import { Inter } from "next/font/google";
import { useRouter } from "next/navigation";

import "@workspace/ui/styles/globals.css";

import { Button } from "@workspace/ui/components/button";

const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  function handleReset() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html>
      <body className={`${interFont.variable}`}>
        <main className="w-full min-h-screen flex flex-col justify-center items-center px-6 py-6">
          <div className="max-w-xl flex flex-col justify-center items-center gap-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground">
                Oops, something went wrong!
              </h2>
              <p className="text-lg text-muted-foreground">
                We&apos;re sorry, but an unexpected error has occurred. Please
                try again later or contact support if the issue persists.
              </p>
            </div>
            <Button variant="outline" onClick={handleReset}>
              Try again
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
