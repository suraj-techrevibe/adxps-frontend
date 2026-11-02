import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { HeartHandshakeIcon } from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

export const metadata: Metadata = {
  title: "Contribution Successful | Kirtan Saanjh",
  description: "Thank you for your contribution to Kirtan Saanjh.",
};

export default function ContributionSuccessPage() {
  return (
    <main className="w-full min-h-dvh flex justify-center items-center px-6 py-6">
      <Card className="max-w-md bg-white/5 border-white/10 text-white">
        <CardContent className="flex flex-col gap-4 items-center text-center pt-4">
          <HeartHandshakeIcon className="size-14 text-amber-400" />
          <div className="space-y-2">
            <h2 className="font-bold text-2xl text-amber-400">Thank You!</h2>
            <p className="text-sm text-white/70">
              Your generous contribution helps us keep the music playing and
              supports the children at HORAC Nepal. A receipt has been sent
              to your email.
            </p>
          </div>
        </CardContent>
        <CardFooter>
          <Link prefetch={false} href="/" className="w-full">
            <Button className="w-full bg-amber-500 hover:bg-amber-600 text-[#0D1F3C] font-bold">
              Back to Home
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
