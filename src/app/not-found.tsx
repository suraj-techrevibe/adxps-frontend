import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <section className="w-full min-h-[100dvh] flex flex-col justify-center items-center gap-8 px-6">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-foreground">404</h1>
        <h2 className="text-lg font-normal text-foreground/60">
          This page is missing or you <br />
          assembled incorrect link.
        </h2>
      </div>

      <Link href="/">
        <Button variant="secondary" className="cursor-pointer">
          Back to Website
        </Button>
      </Link>
    </section>
  );
}
