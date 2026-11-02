import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { CircleXIcon } from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

export const metadata: Metadata = {
  title: "Contribution Cancelled | Kirtan Saanjh",
  description: "Your contribution was cancelled.",
};

export default function ContributionCancelPage() {
  return (
    <main className="w-full min-h-dvh flex justify-center items-center px-6 py-6">
      <Card className="max-w-md bg-white/5 border-white/10 text-white">
        <CardContent className="flex flex-col gap-4 items-center text-center pt-4">
          <CircleXIcon className="size-14 text-white/50" />
          <div className="space-y-2">
            <h2 className="font-bold text-2xl">Contribution Cancelled</h2>
            <p className="text-sm text-white/70">
              No payment has been charged. If you change your mind,
              we&apos;d love your support!
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <Link prefetch={false} href="/" className="w-full">
            <Button className="w-full bg-amber-500 hover:bg-amber-600 text-[#0D1F3C] font-bold">
              Back to Home
            </Button>
          </Link>
          <Link prefetch={false} href="/#contribute" className="w-full">
            <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
              Try Again
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
