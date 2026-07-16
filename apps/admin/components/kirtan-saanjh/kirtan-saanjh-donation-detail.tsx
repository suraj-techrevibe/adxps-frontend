"use client";

import React from "react";
import { useParams } from "next/navigation";
import { CloudAlertIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Badge } from "@workspace/ui/components/badge";
import { Spinner } from "@workspace/ui/components/spinner";

import { cn } from "@workspace/ui/lib/utils";
import { useGetKirtanSaanjhDonationByIdQuery } from "@/store/api/kirtan-saanjh-api";
import { kirtanSaanjhPaymentStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";

export function KirtanSaanjhDonationDetail() {
  const params = useParams<{ donationId: string }>();

  const { data: donation, isLoading, isError } =
    useGetKirtanSaanjhDonationByIdQuery(params.donationId);

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Spinner />
      </div>
    );
  }

  if (isError || !donation) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />
        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to load donation</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified donation could not be found.
          </p>
        </div>
      </div>
    );
  }

  const paymentOption = kirtanSaanjhPaymentStatuses.find(
    (s) => s.value === donation.payment.status
  );

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Donation Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Donor Name</p>
            <p className="font-medium">{donation.donorName || "Anonymous"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Donor Email</p>
            <p className="font-medium">{donation.donorEmail || "-"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Amount</p>
            <p className="font-medium">
              {new Intl.NumberFormat("en-AU", {
                style: "currency",
                currency: donation.currency || "AUD",
              }).format(donation.amount)}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Currency</p>
            <p className="font-medium">{donation.currency}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">HORAC Nepal Share (10%)</p>
            <p className="font-medium">
              {new Intl.NumberFormat("en-AU", {
                style: "currency",
                currency: donation.currency || "AUD",
              }).format(donation.horacShare)}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Payment Status</p>
            <Badge
              variant="outline"
              className={cn(paymentOption?.className, "mt-1")}
            >
              {paymentOption?.label ?? donation.payment.status}
            </Badge>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Stripe Session ID</p>
            <p className="font-medium break-all text-sm">
              {donation.stripeSessionId || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Stripe Payment Intent ID</p>
            <p className="font-medium break-all text-sm">
              {donation.stripePaymentIntentId || "-"}
            </p>
          </div>
          {donation.payment.paidAt && (
            <div>
              <p className="text-sm text-muted-foreground">Paid At</p>
              <p className="font-medium">
                {new Date(donation.payment.paidAt).toLocaleString()}
              </p>
            </div>
          )}
          {donation.payment.refundedAt && (
            <div>
              <p className="text-sm text-muted-foreground">Refunded At</p>
              <p className="font-medium">
                {new Date(donation.payment.refundedAt).toLocaleString()}
              </p>
            </div>
          )}
          <div>
            <p className="text-sm text-muted-foreground">Created At</p>
            <p className="font-medium">
              {new Date(donation.createdAt).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Updated At</p>
            <p className="font-medium">
              {new Date(donation.updatedAt).toLocaleString()}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
