"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Button } from "@workspace/ui/components/button";

export function EventAdvertisementDialog() {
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
            src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN6Prx36Rhl2NWvpuy8BZqLEc0TtDxz9fgi1R7"
            alt="banner"
            unoptimized={true}
            width={480}
            height={480}
            className="w-full h-48 rounded-t-lg object-center object-cover"
          />
        </div>

        <div className="px-6 text-center">
          <h2 className="text-xl font-bold">
            The Soul Art Project presents KIRTAN SAANJH
          </h2>
          <p className="text-muted-foreground">
            Join us for a heartfelt musical evening where ancient chants flow
            into contemporary soul. A gentle space to slow down, breathe, and
            return to yourself through live kirtan, rhythm, and shared presence.
          </p>
        </div>

        <DialogFooter className="px-6 pb-6 flex-col sm:flex-col">
          <Button
            onClick={() => {
              setIsOpen(false);
              router.push(
                "https://event.adxps.com.au/events/the-soul-art-project-presents-kirtan-saanjh-7nkJvqsA4W"
              );
            }}
          >
            Reserve seat
          </Button>
          <DialogClose asChild>
            <Button variant="outline">Maybe later</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
