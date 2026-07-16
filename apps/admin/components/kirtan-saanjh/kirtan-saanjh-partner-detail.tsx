"use client";

import React from "react";
import { useParams } from "next/navigation";
import { CloudAlertIcon, Trash2Icon } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Textarea } from "@workspace/ui/components/textarea";
import { toast } from "@workspace/ui/components/sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";

import { cn } from "@workspace/ui/lib/utils";
import {
  useGetKirtanSaanjhPartnerByIdQuery,
  useUpdateKirtanSaanjhPartnerWorkflowMutation,
  useDeleteKirtanSaanjhPartnerMutation,
} from "@/store/api/kirtan-saanjh-api";
import { BookingWorkflowStatusEnum } from "@workspace/types/kirtan-saanjh";
import { kirtanSaanjhWorkflowStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";

const detailFields: { label: string; key: keyof import("@workspace/types/kirtan-saanjh").KirtanSaanjhPartner }[] = [
  { label: "First Name", key: "firstName" },
  { label: "Organisation Name", key: "organisationName" },
  { label: "Email", key: "email" },
  { label: "Organisation Details", key: "organisationDetails" },
  { label: "Website", key: "website" },
  { label: "Partner Type", key: "partnerType" },
  { label: "Interest Message", key: "interestMessage" },
  { label: "Notes", key: "notes" },
];

const workflowTransitions: Partial<Record<BookingWorkflowStatusEnum, BookingWorkflowStatusEnum[]>> = {
  [BookingWorkflowStatusEnum.SUBMITTED]: [
    BookingWorkflowStatusEnum.IN_PROGRESS,
    BookingWorkflowStatusEnum.ON_HOLD,
    BookingWorkflowStatusEnum.COMPLETED,
    BookingWorkflowStatusEnum.CANCELLED,
  ],
  [BookingWorkflowStatusEnum.IN_PROGRESS]: [
    BookingWorkflowStatusEnum.ON_HOLD,
    BookingWorkflowStatusEnum.COMPLETED,
    BookingWorkflowStatusEnum.CANCELLED,
  ],
  [BookingWorkflowStatusEnum.ON_HOLD]: [
    BookingWorkflowStatusEnum.IN_PROGRESS,
    BookingWorkflowStatusEnum.COMPLETED,
    BookingWorkflowStatusEnum.CANCELLED,
  ],
  [BookingWorkflowStatusEnum.COMPLETED]: [BookingWorkflowStatusEnum.CANCELLED],
  [BookingWorkflowStatusEnum.CANCELLED]: [],
};

export function KirtanSaanjhPartnerDetail() {
  const params = useParams<{ partnerId: string }>();
  const router = useRouter();

  const { data: partner, isLoading, isError } =
    useGetKirtanSaanjhPartnerByIdQuery(params.partnerId);
  const [updateWorkflow, { isLoading: isUpdating }] =
    useUpdateKirtanSaanjhPartnerWorkflowMutation();
  const [deletePartner, { isLoading: isDeleting }] =
    useDeleteKirtanSaanjhPartnerMutation();

  const [adminNotes, setAdminNotes] = React.useState("");

  React.useEffect(() => {
    if (partner) {
      setAdminNotes(partner.workflow.adminNotes ?? "");
    }
  }, [partner]);

  async function handleStatusChange(status: BookingWorkflowStatusEnum) {
    try {
      await updateWorkflow({
        id: params.partnerId,
        body: { status, adminNotes: adminNotes || undefined },
      }).unwrap();
      toast.success("Workflow status updated");
    } catch {
      toast.error("Failed to update workflow status");
    }
  }

  async function handleDelete() {
    try {
      await deletePartner(params.partnerId).unwrap();
      toast.success("Partner deleted");
      router.push("/kirtan-saanjh/partners");
    } catch {
      toast.error("Failed to delete partner");
    }
  }

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Spinner />
      </div>
    );
  }

  if (isError || !partner) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />
        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to load partner</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified partner could not be found.
          </p>
        </div>
      </div>
    );
  }

  const currentStatus = partner.workflow.status;
  const statusOption = kirtanSaanjhWorkflowStatuses.find(
    (s) => s.value === currentStatus
  );
  const allowedTransitions = workflowTransitions[currentStatus] ?? [];

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Partner Details</CardTitle>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? <Spinner className="size-4" /> : <Trash2Icon className="size-4" />}
            Delete
          </Button>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {detailFields.map(({ label, key }) => (
            <div key={key}>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="font-medium">
                {partner[key] as string || "-"}
              </p>
            </div>
          ))}
          <div>
            <p className="text-sm text-muted-foreground">Created At</p>
            <p className="font-medium">
              {new Date(partner.createdAt).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Updated At</p>
            <p className="font-medium">
              {new Date(partner.updatedAt).toLocaleString()}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workflow</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Status</p>
            {allowedTransitions.length > 0 ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild disabled={isUpdating}>
                  <span>
                    <Badge
                      variant="outline"
                      className={cn(
                        statusOption?.className,
                        "cursor-pointer mt-1"
                      )}
                    >
                      {isUpdating ? (
                        <Spinner className="size-3" />
                      ) : (
                        statusOption?.label
                      )}
                    </Badge>
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-36">
                  {allowedTransitions.map((status) => {
                    const option = kirtanSaanjhWorkflowStatuses.find(
                      (s) => s.value === status
                    );
                    return (
                      <DropdownMenuItem
                        key={status}
                        onClick={() => handleStatusChange(status)}
                      >
                        {option?.label}
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Badge
                variant="outline"
                className={cn(statusOption?.className, "mt-1")}
              >
                {statusOption?.label ?? "-"}
              </Badge>
            )}
          </div>

          {partner.workflow.completedAt && (
            <div>
              <p className="text-sm text-muted-foreground">Completed At</p>
              <p className="font-medium">
                {new Date(partner.workflow.completedAt).toLocaleString()}
              </p>
            </div>
          )}

          {partner.workflow.cancelledAt && (
            <div>
              <p className="text-sm text-muted-foreground">Cancelled At</p>
              <p className="font-medium">
                {new Date(partner.workflow.cancelledAt).toLocaleString()}
              </p>
            </div>
          )}

          <div className="col-span-1 sm:col-span-2">
            <p className="text-sm text-muted-foreground mb-1">Admin Notes</p>
            <Textarea
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add admin notes..."
              rows={3}
            />
            <Button
              size="sm"
              variant="outline"
              className="mt-2"
              onClick={() =>
                updateWorkflow({
                  id: params.partnerId,
                  body: {
                    status: currentStatus,
                    adminNotes: adminNotes || undefined,
                  },
                })
                  .unwrap()
                  .then(() => toast.success("Notes saved"))
                  .catch(() => toast.error("Failed to save notes"))
              }
            >
              Save Notes
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
