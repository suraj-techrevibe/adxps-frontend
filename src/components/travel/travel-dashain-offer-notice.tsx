"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function TravelDashainOfferNotice() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsOpen(true);
    }, 1000);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="p-0 border-none">
        <DialogHeader className="sr-only">
          <DialogTitle className="text-start">Dashain Offer</DialogTitle>
        </DialogHeader>

        <div>
          <Image
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNvHdikDo0KYahNx34yDJLZm6wgfT7kXrjlRn1"
            alt="banner"
            unoptimized={true}
            width={480}
            height={480}
            className="w-full h-48 rounded-t-lg object-center object-cover"
          />
        </div>

        <div className="px-6 text-center">
          <h2 className="text-xl font-bold">Dashain Special Offers</h2>
          <p className="text-muted-foreground">
            Explore our special Dashain flight offers to Nepal and celebrate the
            festival with your loved ones. Book now for the best travel
            experience.
          </p>
        </div>

        <DialogFooter className="px-6 pb-6 flex-col sm:flex-col">
          <Button
            onClick={() => {
              setIsOpen(false);
              router.push("/travel#hot-flight-deals");
            }}
          >
            Browse flight deals
          </Button>
          <DialogClose asChild>
            <Button variant="outline">Maybe later</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
