"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeftIcon, Trash2Icon } from "lucide-react";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Separator } from "@workspace/ui/components/separator";
import { toast } from "@workspace/ui/components/sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@workspace/ui/components/alert-dialog";

import {
  useGetOrganizerRequestByIdQuery,
  useDeleteOrganizerRequestMutation,
} from "@/store/api/event-api";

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

  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);
  const [deleteRequest, { isLoading: isDeleting }] = useDeleteOrganizerRequestMutation();

  const { data, isLoading, error } = useGetOrganizerRequestByIdQuery(requestId);

  const request = data?.data;

  async function handleDelete() {
    try {
      await deleteRequest(requestId).unwrap();
      toast.success("Organiser request deleted");
      router.push("/event-organizer-requests");
    } catch {
      toast.error("Failed to delete organiser request");
    }
  }

  return (
    <div className="space-y-6">
      {/* Back button + title + delete action */}
      <div className="flex items-center justify-between gap-4">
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

        {request && (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setDeleteDialogOpen(true)}
            disabled={isDeleting}
          >
            <Trash2Icon className="size-4 mr-2" />
            Delete Request
          </Button>
        )}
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

          <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Organiser Request</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete the organiser application from{" "}
                  <strong>{request.firstName} {request.lastName}</strong> ({request.organizationName})? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      )}
    </div>
  );
}
