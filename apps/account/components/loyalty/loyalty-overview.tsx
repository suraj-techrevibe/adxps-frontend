"use client";

import React from "react";
import { AlertCircleIcon, CoinsIcon, MinusIcon, PlusIcon } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Separator } from "@workspace/ui/components/separator";
import { Card, CardContent } from "@workspace/ui/components/card";
import { Alert, AlertDescription } from "@workspace/ui/components/alert";

import { useAppSelector } from "@/hooks/use-app-selector";
import { useConverLoyaltyPointsMutation } from "@/store/api/voucher-api";

const LOYALTY_REDEMPTION_MINIMUM_THRESHOLD = 75;
const LOYALTY_REDEMPTION_COUNTER_STEP = 15;
const LOYALTY_REDEMPTION_CONVERSION_RATE = 15;

export function LoyaltyOverview() {
  const profile = useAppSelector((state) => state.profile.info);

  const [isDialogOpen, setIsDialogOpen] = React.useState<boolean>(false);
  const [pointsToConvert, setPointsToConvert] = React.useState<number>(
    LOYALTY_REDEMPTION_MINIMUM_THRESHOLD
  );

  const [convertLoyaltyPoints, { isLoading }] =
    useConverLoyaltyPointsMutation();

  const handleChangePoints = React.useCallback(
    (action: "increment" | "decrement") => {
      if (!profile) {
        return;
      }

      if (action === "increment") {
        if (
          pointsToConvert + LOYALTY_REDEMPTION_COUNTER_STEP <
          profile.loyaltyPoints.available
        ) {
          setPointsToConvert((prev) => prev + LOYALTY_REDEMPTION_COUNTER_STEP);
        }
      } else {
        if (pointsToConvert > LOYALTY_REDEMPTION_MINIMUM_THRESHOLD) {
          setPointsToConvert((prev) => prev - LOYALTY_REDEMPTION_COUNTER_STEP);
        }
      }
    },
    [pointsToConvert, profile]
  );

  const handleConvertPoints = React.useCallback(async () => {
    try {
      if (!profile) {
        return;
      }

      if (
        profile.loyaltyPoints.available >= LOYALTY_REDEMPTION_MINIMUM_THRESHOLD
      ) {
        await convertLoyaltyPoints({
          points: pointsToConvert,
        }).unwrap();
        setIsDialogOpen(false);
        setPointsToConvert(LOYALTY_REDEMPTION_MINIMUM_THRESHOLD);
        toast.success("Redeem AD Coins successfully.");
      }
    } catch {
      toast.error("Failed to redeem AD Coins.");
    }
  }, [pointsToConvert, profile, convertLoyaltyPoints]);

  if (!profile) {
    return null;
  }

  return (
    <>
      <Card className="bg-[#FDEBCE] shadow-none border-0 w-full">
        <CardContent className="flex gap-4 justify-between items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <h1 className="text-4xl font-bold">
                {profile.loyaltyPoints.available}
              </h1>
              <CoinsIcon className="size-9" />
            </div>

            <p className="text-sm text-muted-foreground">Available coins</p>
          </div>

          <Button onClick={() => setIsDialogOpen(true)}>Redeem</Button>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Redeem AD Coins</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* <Alert>
              <AlertCircleIcon />
              <AlertTitle>AD Coins Policy</AlertTitle>
              <AlertDescription>
                <ul className="list-inside list-disc text-sm">
                  <li>
                    Every {LOYALTY_REDEMPTION_CONVERSION_RATE} AD Coins can be
                    redeemed for an A$1.00 voucher.
                  </li>
                  <li>
                    A minimum balance of {LOYALTY_REDEMPTION_MINIMUM_THRESHOLD}
                    AD Coins is required to initiate a conversion.
                  </li>
                </ul>
              </AlertDescription>
            </Alert> */}

            <div className="border rounded-lg w-full px-4 py-4 flex items-center justify-between">
              <Button
                variant="default"
                size="icon-lg"
                disabled={
                  pointsToConvert <= LOYALTY_REDEMPTION_MINIMUM_THRESHOLD
                }
                onClick={() => handleChangePoints("decrement")}
              >
                <MinusIcon />
              </Button>

              <div className="text-center">
                <p className="text-4xl font-bold">{pointsToConvert}</p>
                <p className="text-sm text-muted-foreground">coins</p>
              </div>

              <Button
                variant="default"
                size="icon-lg"
                disabled={
                  pointsToConvert + LOYALTY_REDEMPTION_COUNTER_STEP >=
                  profile.loyaltyPoints.available
                }
                onClick={() => handleChangePoints("increment")}
              >
                <PlusIcon />
              </Button>
            </div>

            {profile.loyaltyPoints.available <
            LOYALTY_REDEMPTION_MINIMUM_THRESHOLD ? (
              <Alert variant="destructive">
                <AlertCircleIcon />
                <AlertDescription>
                  Your current coins is below the minimum threshold. Please
                  accumulate at least&nbsp;
                  {LOYALTY_REDEMPTION_MINIMUM_THRESHOLD} AD Coins to convert
                  them into vouchers.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="border rounded-lg w-full px-4 py-4 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-sm">Voucher</p>
                  <p className="font-bold text-lg">
                    A${pointsToConvert / LOYALTY_REDEMPTION_CONVERSION_RATE}
                  </p>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-sm">Remaining Coins</p>
                  <p className="font-bold text-lg">
                    {profile.loyaltyPoints.available - pointsToConvert}
                  </p>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="button"
              disabled={
                profile.loyaltyPoints.available <
                  LOYALTY_REDEMPTION_MINIMUM_THRESHOLD || isLoading
              }
              onClick={handleConvertPoints}
            >
              {isLoading ? <Spinner /> : "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
