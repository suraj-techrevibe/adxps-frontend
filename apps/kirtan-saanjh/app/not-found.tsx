import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@workspace/ui/components/button";

export const metadata: Metadata = {
  title: "Not Found - Kirtan Saanjh",
};

export default function NotFoundPage() {
  return (
    <section className="w-full min-h-[70dvh] flex flex-col justify-center items-center gap-8 px-6">
      <div className="text-center space-y-2">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <p className="text-lg font-normal text-muted-foreground">
          This page is missing or you assembled an incorrect link.
        </p>
      </div>

      <Link prefetch={false} href="/">
        <Button variant="outline" className="cursor-pointer">
          Back to Website
        </Button>
      </Link>
    </section>
  );
}
