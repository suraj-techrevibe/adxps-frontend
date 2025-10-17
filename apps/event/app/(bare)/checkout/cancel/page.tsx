import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CircleXIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

export const metadata: Metadata = {
  title: "Payment Cancelled | AD Events",
  description:
    "Your payment was cancelled. If this was a mistake, please try again to complete your booking with AD Events.",
};

export default function CheckoutCancelPage() {
  return (
    <main className="w-full min-h-dvh flex justify-center items-center px-6 py-6">
      <Card className="max-w-md">
        <CardContent className="flex flex-col gap-4 items-center text-center pt-4">
          <CircleXIcon className="size-14" />

          <div className="space-y-2">
            <h2 className="font-bold text-2xl">Payment Cancelled!</h2>
            <p className="text-sm text-muted-foreground">
              Your transaction was not completed. Don&apos;t worry—no payment
              has been charged. You can try again anytime to secure your
              ticket(s).
            </p>
          </div>
        </CardContent>

        <CardFooter>
          <Link prefetch={false} href="/events" className="w-full">
            <Button className="w-full">Go home</Button>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
