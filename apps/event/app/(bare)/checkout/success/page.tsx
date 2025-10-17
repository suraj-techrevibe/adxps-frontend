import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { CircleCheckIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

export const metadata: Metadata = {
  title: "Payment Successful | AD Events",
  description:
    "Payment completed successfully with AD Events. Your booking is confirmed—get ready to enjoy unforgettable experiences and seamless event management.",
};

export default function CheckoutSuccessPage() {
  return (
    <main className="w-full min-h-dvh flex justify-center items-center px-6 py-6">
      <Card className="max-w-md">
        <CardContent className="flex flex-col gap-4 items-center text-center pt-4">
          <CircleCheckIcon className="size-14" />

          <div className="space-y-2">
            <h2 className="font-bold text-2xl">Payment Successful!</h2>
            <p className="text-sm text-muted-foreground">
              Your ticket(s) have been reserved successfully. We&apos;ve sent
              the details to your registered email. Please present it at the
              event venue for entry.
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
