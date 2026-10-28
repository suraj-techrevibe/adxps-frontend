"use client";

import React from "react";
import { format } from "date-fns";
import { useParams } from "next/navigation";
import { CloudAlertIcon, RotateCwIcon, XCircleIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Spinner } from "@workspace/ui/components/spinner";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/sonner";

import { User } from "@workspace/types/user";
import {
  useGetUserByIdQuery,
  useResendUserInvitationMutation,
  useRevokeUserInvitationMutation,
} from "@/store/api/user-api";
import { PermissionGate } from "@/components/shared/permission-gate";

export function UserDetail() {
  const params = useParams<{ userId: string }>();

  const {
    data: userInfo,
    isLoading,
    isSuccess,
  } = useGetUserByIdQuery(params.userId);
  const [resendInvitation, { isLoading: resending }] = useResendUserInvitationMutation();
  const [revokeInvitation, { isLoading: revoking }] = useRevokeUserInvitationMutation();

  async function handleResendInvitation() {
    try {
      await resendInvitation(params.userId).unwrap();
      toast.success("Invitation resent");
    } catch {
      toast.error("Failed to resend invitation");
    }
  }

  async function handleRevokeInvitation() {
    try {
      await revokeInvitation(params.userId).unwrap();
      toast.success("Invitation revoked");
    } catch {
      toast.error("Failed to revoke invitation");
    }
  }

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Spinner className="size-5" />
      </div>
    );
  }

  if (!isSuccess) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />

        <div className="text-center">
          <h3 className="font-bold text-xl">
            Unable to load tax expert booking
          </h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified tax expert booking could not be found. Please verify
            that the tax expert booking Id is correct and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
        <ProfileInfoCard userInfo={userInfo} />
      </div>

      <div className="flex flex-col gap-4">
        <RewardSummaryCard userInfo={userInfo} />
        <InvitationCard
          userInfo={userInfo}
          resending={resending}
          revoking={revoking}
          onResend={handleResendInvitation}
          onRevoke={handleRevokeInvitation}
        />
      </div>
    </div>
  );
}

function InvitationCard({
  userInfo,
  resending,
  revoking,
  onResend,
  onRevoke,
}: {
  userInfo: User;
  resending: boolean;
  revoking: boolean;
  onResend: () => void;
  onRevoke: () => void;
}) {
  const isPending = userInfo.invitationStatus === "PENDING";

  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Invitation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-muted-foreground">Status</span>
          <Badge variant={isPending ? "secondary" : "outline"}>
            {userInfo.invitationStatus ?? "Not tracked"}
          </Badge>
        </div>
        {userInfo.invitationSentAt && (
          <p className="text-xs text-muted-foreground">
            Sent {format(new Date(userInfo.invitationSentAt), "PPp")}
          </p>
        )}
        {isPending && (
          <PermissionGate permission="USER_INVITATION_MANAGE">
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={onResend} disabled={resending}>
                <RotateCwIcon className="mr-2 size-4" />Resend
              </Button>
              <Button size="sm" variant="destructive" onClick={onRevoke} disabled={revoking}>
                <XCircleIcon className="mr-2 size-4" />Revoke
              </Button>
            </div>
          </PermissionGate>
        )}
      </CardContent>
    </Card>
  );
}

function ProfileInfoCard({ userInfo }: { userInfo: User }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>Profile Info</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Name
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">{userInfo.name}</p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Email
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {userInfo.email}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Phone
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {userInfo.phone}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Role
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">{userInfo.role}</p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Is email verified?
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {userInfo.isEmailVerified ? "Yes" : "No"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Is phone verified?
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {userInfo.isPhoneVerified ? "Yes" : "No"}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Joined At
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {format(userInfo.createdAt, "PPp")}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Last Updated
          </p>
          <p className="text-xs border px-3 py-2 rounded-lg">
            {format(userInfo.updatedAt, "PPp")}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function RewardSummaryCard({ userInfo }: { userInfo: User }) {
  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle>AD Coins Overview</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Balance
          </p>
          <p className="font-semibold text-sm">
            {userInfo.loyaltyPoints.available}
          </p>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Total Earned
          </p>
          <p className="font-semibold text-sm">
            {userInfo.loyaltyPoints.total}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
