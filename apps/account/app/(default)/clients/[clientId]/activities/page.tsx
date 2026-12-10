"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { useGetClientActivitiesQuery } from "@/store/api/user-api";

export default function ClientActivitiesPage() {
  const params = useParams<{ clientId: string }>();
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching } = useGetClientActivitiesQuery({
    clientId: params.clientId,
    page,
  });

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold">
          {data?.client?.name ?? "Client"} activities
        </h1>
        <p className="text-sm text-gray-500">
          Bookings and services completed by this client.
        </p>
      </div>
      <div className="rounded-xl border bg-white">
        <div className="divide-y">
          {isLoading ? (
            <p className="p-6 text-sm text-gray-500">Loading activities...</p>
          ) : data?.activities.length ? (
            data.activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-4"
              >
                <div>
                  <p className="font-medium">{activity.title}</p>
                  <p className="text-xs text-gray-500">
                    {activity.referenceNumber ?? activity.type}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm capitalize">
                    {activity.status?.toLowerCase()}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(activity.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="p-6 text-sm text-gray-500">
              No activity recorded yet.
            </p>
          )}
        </div>
        {(data?.totalPages ?? 0) > 1 && (
          <div className="flex items-center justify-between border-t p-4 text-sm">
            <span className="text-gray-500">
              Page {data?.page ?? page} of {data?.totalPages ?? 1}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded border px-3 py-1 disabled:opacity-50"
                disabled={page <= 1 || isFetching}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                Previous
              </button>
              <button
                type="button"
                className="rounded border px-3 py-1 disabled:opacity-50"
                disabled={page >= (data?.totalPages ?? 1) || isFetching}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
