"use client";

import React from "react";
import { format } from "date-fns";
import { CheckIcon, CopyIcon, ReceiptIcon } from "lucide-react";

import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Separator } from "@workspace/ui/components/separator";
import { Card, CardContent } from "@workspace/ui/components/card";

import { cn } from "@workspace/ui/lib/utils";
import { ModifiedVoucher } from "@workspace/types/voucher";
import { voucherStatuses } from "@/constants/voucher-statuses";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";

export default function VoucherCard({ voucher }: { voucher: ModifiedVoucher }) {
  const statusOption = voucherStatuses.find((i) => i.value === voucher.status);

  const [isCodeCopied, setIsCodeCopied] = React.useState<boolean>(false);

  async function copyToClipboard() {
    await navigator.clipboard.writeText(voucher.code);
    setIsCodeCopied(true);
    setTimeout(() => setIsCodeCopied(false), 2000);
  }

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex gap-4 justify-between items-start">
          <div className="flex gap-4">
            <div
              className={cn(
                "size-12 hidden sm:flex justify-center items-center shrink-0 bg-primary rounded-md",
                statusOption?.className
              )}
            >
              <ReceiptIcon className="size-7" />
            </div>

            <div>
              <p className="text-xl font-bold">
                {`${getCurrencySymbol(voucher.currency)}${voucher.amount} Voucher`}
              </p>
              <p className="text-sm text-muted-foreground">
                {voucher.pointsUsed} AD Coins
              </p>
            </div>
          </div>

          <Badge className={cn(statusOption?.className)}>
            {statusOption?.label ?? "N/A"}
          </Badge>
        </div>

        <Separator />

        <div className="flex flex-col sm:flex-row gap-2 justify-between items-start">
          <div className="text-left">
            <p className="text-sm text-muted-foregrounds">Voucher Code</p>
            <div className="flex gap-2 items-center">
              <p className="font-bold text-lg">{voucher.code}</p>
              <Button
                size="icon-sm"
                variant="ghost"
                onClick={copyToClipboard}
                className="rounded-lg hover:bg-accent"
              >
                {isCodeCopied ? (
                  <CheckIcon className="size-4 text-muted-foreground" />
                ) : (
                  <CopyIcon className="size-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-sm text-muted-foreground">Expires On</p>
            <p className="font-bold text-lg">
              {format(voucher.expiresAt, "PP")}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
