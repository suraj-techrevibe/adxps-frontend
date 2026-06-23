import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CircleXIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

export const metadata: Metadata = {
  title: "Donation Cancelled | AD Events",
  description:
    "Your donation was not completed. No payment has been charged — you can try again anytime.",
};

export default function DonateCancelPage() {
  return (
    <main className="w-full min-h-dvh flex justify-center items-center px-6 py-6">
      <Card className="max-w-md">
        <CardContent className="flex flex-col gap-4 items-center text-center pt-4">
          <CircleXIcon className="size-14" />

          <div className="space-y-2">
            <h2 className="font-bold text-2xl">Donation Cancelled</h2>
            <p className="text-sm text-muted-foreground">
              No payment has been charged. If you&apos;d still like to support
              this event, you can try again whenever you&apos;re ready.
            </p>
          </div>
        </CardContent>

        <CardFooter className="flex-col gap-2">
          <Link prefetch={false} href="/" className="w-full">
            <Button className="w-full">Browse events</Button>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
