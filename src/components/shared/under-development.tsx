import React from "react";
import Link from "next/link";
import { PickaxeIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export function UnderDevelopment() {
  return (
    <section className="text-center max-w-2xl px-6 py-6 mx-auto flex flex-col gap-4 items-center justify-center min-h-[100dvh]">
      <PickaxeIcon className="w-10 h-10" />

      <h2 className="text-4xl font-black">Work in Progress</h2>

      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">
          We&apos;re currently working hard to bring you a better experience.
          This page isn&apos;t quite ready yet, but it will be soon!
        </p>
        <p className="text-sm text-muted-foreground">
          Please check back later or stay tuned for updates.
        </p>
      </div>

      <Link href="/">
        <Button>Go to home</Button>
      </Link>
    </section>
  );
}
