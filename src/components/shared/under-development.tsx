import { CogIcon } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";

export function UnderDevelopment() {
  return (
    <main className="min-h-[100dvh] flex flex-col gap-6 items-center justify-center">
      <CogIcon className="w-12 h-12" />

      <div className="text-center flex flex-col gap-1">
        <p className="font-semibold">We're still</p>
        <h1 className="text-4xl font-black">Building Our Website.</h1>
      </div>

      <div className="text-center">
        <p className="text-base font-medium text-muted-foreground">
          We’re working on something awesome!
        </p>
        <p className="text-base font-medium text-muted-foreground">
          Check back soon.
        </p>
      </div>

      <Link href="/">
        <Button size="lg">Back to home</Button>
      </Link>
    </main>
  );
}
