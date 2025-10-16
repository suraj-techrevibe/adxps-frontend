"use client";

import {
  FileTextIcon,
  PhoneIcon,
  ReceiptIcon,
  SquareSigmaIcon,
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
} from "@workspace/ui/components/dialog";
import { Button } from "@workspace/ui/components/button";

export function TaxationNoticeDialog() {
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
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle className="text-start">
            It&apos;s Time to File Your Tax Return
          </DialogTitle>
          <DialogDescription className="text-start">
            Don&apos;t delay—complete your tax return today. We&apos;ll help you
            report your income, claim deductions, and meet all requirements
            accurately and easily. Choose an option to get started:
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 p2-4">
          <p className="text-sm font-medium text-gray-700 mb-2">
            Choose an option to get started:
          </p>

          <div className="grid gap-2">
            <Link
              prefetch={false}
              href={`${process.env.NEXT_PUBLIC_DOMAIN_TAX!}/book-expert`}
            >
              <Button
                variant="outline"
                className="w-full justify-start"
                size="sm"
              >
                <PhoneIcon className="mr-2 h-4 w-4" />
                Request a Callback from Tax Expert
              </Button>
            </Link>

            <Link
              prefetch={false}
              href={`${process.env.NEXT_PUBLIC_DOMAIN_TAX!}/file-tax`}
            >
              <Button
                variant="outline"
                className="w-full justify-start"
                size="sm"
              >
                <FileTextIcon className="mr-2 h-4 w-4" />
                File Tax Return Now
              </Button>
            </Link>

            <Link
              prefetch={false}
              href={`${process.env.NEXT_PUBLIC_DOMAIN_TAX!}/#calculator`}
            >
              <Button
                variant="outline"
                className="w-full justify-start"
                size="sm"
              >
                <SquareSigmaIcon className="mr-2 h-4 w-4" />
                Calculate Your Tax Refund
              </Button>
            </Link>

            <Link
              prefetch={false}
              href={`${process.env.NEXT_PUBLIC_DOMAIN_TAX!}/pricing`}
            >
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
                size="sm"
              >
                <ReceiptIcon className="mr-2 h-4 w-4" />
                View Our Service Charges
              </Button>
            </Link>
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Maybe later</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
