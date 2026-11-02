"use client";

import React from "react";
import { format } from "date-fns";

import { Badge } from "@workspace/ui/components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Skeleton } from "@workspace/ui/components/skeleton";

import { cn } from "@workspace/ui/lib/utils";
import { useGetContactSubmissionByIdQuery } from "@/store/api/contact-submission-api";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";

const moduleBadgeClass: Record<string, string> = {
  CORE: "bg-blue-100 text-blue-800 border-blue-200",
  TAXATION: "bg-amber-100 text-amber-800 border-amber-200",
  TRAVEL: "bg-emerald-100 text-emerald-800 border-emerald-200",
  CONSULT: "bg-purple-100 text-purple-800 border-purple-200",
  EVENT: "bg-rose-100 text-rose-800 border-rose-200",
};

interface ContactSubmissionViewProps {
  contactSubmissionId: string;
}

export function ContactSubmissionView({
  contactSubmissionId,
}: ContactSubmissionViewProps) {
  const { data, isLoading, error } =
    useGetContactSubmissionByIdQuery(contactSubmissionId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <p className="text-destructive text-center py-12">
        Failed to load contact submission.
      </p>
    );
  }

  const statusOption = bookingWorkflowStatuses.find(
    (s) => s.value === data.workflow.status
  );

  const detailItems = [
    { label: "Submission ID", value: data.id },
    {
      label: "Module",
      value: (
        <Badge variant="outline" className={cn(moduleBadgeClass[data.module])}>
          {data.module}
        </Badge>
      ),
    },
    {
      label: "Name",
      value: `${data.firstName} ${data.lastName}`,
    },
    { label: "Email", value: data.email },
    { label: "Phone", value: data.phone },
    { label: "Purpose", value: data.purpose },
    { label: "Notes", value: data.notes },
    {
      label: "Status",
      value: (
        <Badge variant="outline" className={cn(statusOption?.className)}>
          {statusOption?.label ?? data.workflow.status}
        </Badge>
      ),
    },
    {
      label: "Admin Notes",
      value: data.workflow.adminNotes ?? "—",
    },
    {
      label: "Submitted At",
      value: format(data.createdAt, "PPp"),
    },
    {
      label: "Last Updated",
      value: format(data.updatedAt, "PPp"),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submission Details</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="divide-y">
          {detailItems.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-3 gap-4 py-3 text-sm"
            >
              <dt className="font-medium text-muted-foreground">
                {item.label}
              </dt>
              <dd className="col-span-2">{item.value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
