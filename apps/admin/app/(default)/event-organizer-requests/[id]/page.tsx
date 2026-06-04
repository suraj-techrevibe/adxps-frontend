"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Separator } from "@workspace/ui/components/separator";

import { useGetOrganizerRequestByIdQuery } from "@/store/api/event-api";

const statusVariant: Record<string, "default" | "outline" | "destructive" | "secondary"> = {
  PENDING: "secondary",
  APPROVED: "default",
  REJECTED: "destructive",
};

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-4 py-2">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="col-span-2 text-sm">{value || <span className="text-muted-foreground italic">Not provided</span>}</dd>
    </div>
  );
}

export default function OrganizerRequestDetailPage() {
  const params = useParams();
  const router = useRouter();
  const requestId = params.id as string;

  const { data, isLoading, error } = useGetOrganizerRequestByIdQuery(requestId);

  const request = data?.data;

  return (
    <div className="space-y-6">
      {/* Back button + title */}
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeftIcon className="size-4" />
        </Button>
        <div>
          <h2 className="text-xl font-bold tracking-tight">Organiser Request Details</h2>
          <p className="text-sm text-muted-foreground">
            Review the organiser application.
          </p>
        </div>
      </div>

      {isLoading ? (
        <Card>
          <CardHeader><Skeleton className="h-6 w-48" /></CardHeader>
          <CardContent className="space-y-3">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-full" />
            ))}
          </CardContent>
        </Card>
      ) : error || !request ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            Request not found or an error occurred.
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Status banner */}
          <Card>
            <CardContent className="flex items-center justify-between py-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <Badge variant={statusVariant[request.status]} className="mt-1 text-sm px-3 py-1">
                  {request.status}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Submitted: {new Date(request.createdAt).toLocaleDateString("en-AU", {
                  day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
                })}
              </p>
            </CardContent>
          </Card>

          {/* Personal Details */}
          <Card>
            <CardHeader><CardTitle className="text-base">Personal Details</CardTitle></CardHeader>
            <CardContent>
              <dl>
                <DetailRow label="First Name" value={request.firstName} />
                <Separator />
                <DetailRow label="Last Name" value={request.lastName} />
                <Separator />
                <DetailRow label="Email" value={request.email} />
                <Separator />
                <DetailRow label="Phone" value={request.phone} />
              </dl>
            </CardContent>
          </Card>

          {/* Organisation Details */}
          <Card>
            <CardHeader><CardTitle className="text-base">Organisation Details</CardTitle></CardHeader>
            <CardContent>
              <dl>
                <DetailRow label="Organisation Name" value={request.organizationName} />
                <Separator />
                <DetailRow label="Organisation Type" value={request.organizationType} />
                <Separator />
                <DetailRow label="Events Per Year" value={request.eventsPerYear} />
                <Separator />
                <DetailRow label="Website / Social" value={request.website} />
              </dl>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <Card>
            <CardHeader><CardTitle className="text-base">Additional Information</CardTitle></CardHeader>
            <CardContent>
              <dl>
                <DetailRow label="Event Description" value={request.eventsDescription} />
                <Separator />
                <DetailRow label="Additional Notes" value={request.additionalInfo} />
              </dl>
            </CardContent>
          </Card>

          {/* Rejection Reason (if rejected) */}
          {request.status === "REJECTED" && request.rejectionReason && (
            <Card>
              <CardHeader><CardTitle className="text-base text-destructive">Rejection Reason</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm">{request.rejectionReason}</p>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
