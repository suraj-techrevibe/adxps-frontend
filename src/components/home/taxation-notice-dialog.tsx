"use client";

import {
  BadgePercentIcon,
  CalculatorIcon,
  FileTextIcon,
  HeadsetIcon,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function TaxationNoticeDialog() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsOpen(true);
    }, 2000);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-start">
            It&apos;s Time to Do Your Tax Return
          </DialogTitle>
          <DialogDescription className="text-start">
            Don&apos;t wait, file your tax return today. We&apos;ll help you
            report your income, claim deductions, and meet all requirements
            accurately and easily. Choose an option to get started:
          </DialogDescription>
        </DialogHeader>

        <ul className="text-muted-foreground text-sm flex flex-col gap-1.5">
          <li className="flex gap-1 items-center">
            <FileTextIcon className="size-4" />
            <Link href="/taxation/file-tax" className="hover:underline">
              File Tax Return Now
            </Link>
          </li>
          <li className="flex gap-1 items-center">
            <HeadsetIcon className="size-4" />
            <Link href="/taxation/book-expert" className="hover:underline">
              Get Callback from Our Expert
            </Link>
          </li>
          <li className="flex gap-1 items-center">
            <CalculatorIcon className="size-4" />
            <Link href="/taxation#calculator" className="hover:underline">
              Calculate the Tax Return
            </Link>
          </li>
          <li className="flex gap-1 items-center">
            <BadgePercentIcon className="size-4" />
            <Link href="/taxation/pricing" className="hover:underline">
              Find Out About Service Charge
            </Link>
          </li>
        </ul>

        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
