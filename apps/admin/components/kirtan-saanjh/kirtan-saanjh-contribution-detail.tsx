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

  const { data: contribution, isLoading, isError } =
    useGetKirtanSaanjhDonationByIdQuery(params.donationId);

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Spinner />
      </div>
    );
  }

  if (isError || !contribution) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />
        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to load contribution</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified contribution could not be found.
          </p>
        </div>
      </div>
    );
  }

  const paymentOption = kirtanSaanjhPaymentStatuses.find(
    (s) => s.value === contribution.payment.status
  );

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Contribution Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Contributor Name</p>
            <p className="font-medium">{contribution.donorName || "Anonymous"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Contributor Email</p>
            <p className="font-medium">{contribution.donorEmail || "-"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Amount</p>
            <p className="font-medium">
              {new Intl.NumberFormat("en-AU", {
                style: "currency",
                currency: contribution.currency || "AUD",
              }).format(contribution.amount)}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Currency</p>
            <p className="font-medium">{contribution.currency}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">HORAC Nepal Share (10%)</p>
            <p className="font-medium">
              {new Intl.NumberFormat("en-AU", {
                style: "currency",
                currency: contribution.currency || "AUD",
              }).format(contribution.horacShare)}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Payment Status</p>
            <Badge
              variant="outline"
              className={cn(paymentOption?.className, "mt-1")}
            >
              {paymentOption?.label ?? contribution.payment.status}
            </Badge>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Stripe Session ID</p>
            <p className="font-medium break-all text-sm">
              {contribution.stripeSessionId || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Stripe Payment Intent ID</p>
            <p className="font-medium break-all text-sm">
              {contribution.stripePaymentIntentId || "-"}
            </p>
          </div>
          {contribution.payment.paidAt && (
            <div>
              <p className="text-sm text-muted-foreground">Paid At</p>
              <p className="font-medium">
                {new Date(contribution.payment.paidAt).toLocaleString()}
              </p>
            </div>
          )}
          {contribution.payment.refundedAt && (
            <div>
              <p className="text-sm text-muted-foreground">Refunded At</p>
              <p className="font-medium">
                {new Date(contribution.payment.refundedAt).toLocaleString()}
              </p>
            </div>
          )}
          <div>
            <p className="text-sm text-muted-foreground">Created At</p>
            <p className="font-medium">
              {new Date(contribution.createdAt).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Updated At</p>
            <p className="font-medium">
              {new Date(contribution.updatedAt).toLocaleString()}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
