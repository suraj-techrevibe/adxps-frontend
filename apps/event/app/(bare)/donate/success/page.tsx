import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { HeartHandshakeIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardFooter } from "@workspace/ui/components/card";

export const metadata: Metadata = {
  title: "Donation Successful | AD Events",
  description:
    "Thank you for your generous donation! Your support helps bring more community events to life.",
};

export default function DonateSuccessPage() {
  return (
    <main className="w-full min-h-dvh flex justify-center items-center px-6 py-6">
      <Card className="max-w-md">
        <CardContent className="flex flex-col gap-4 items-center text-center pt-4">
          <span className="flex items-center justify-center size-14 rounded-full bg-rose-100 dark:bg-rose-900/50">
            <HeartHandshakeIcon className="size-7 text-rose-600 dark:text-rose-400" />
          </span>

          <div className="space-y-2">
            <h2 className="font-bold text-2xl">Thank You!</h2>
            <p className="text-sm text-muted-foreground">
              Your donation has been received. We&apos;re so grateful for your
              generosity — it makes a real difference in bringing our community
              together.
            </p>
          </div>
        </CardContent>

        <CardFooter>
          <Link prefetch={false} href="/" className="w-full">
            <Button className="w-full">Browse events</Button>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
