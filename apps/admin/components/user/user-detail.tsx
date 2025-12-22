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
import { Spinner } from "@workspace/ui/components/spinner";

import { useGetUserByIdQuery } from "@/store/api/user-api";
import { format } from "date-fns";

export function UserDetail() {
  const params = useParams<{ userId: string }>();

  const {
    data: userInfo,
    isLoading,
    isSuccess,
  } = useGetUserByIdQuery(params.userId);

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
    <Card className="gap-4">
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
