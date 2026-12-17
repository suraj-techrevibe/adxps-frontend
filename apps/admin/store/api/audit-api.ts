import { apiSlice } from "@workspace/store/api-slice";

export type AuditActivity = {
  id: string;
  actor: { id?: string; name?: string; email?: string } | string;
  actorRole: string;
  module: string;
  action: string;
  method: string;
  path: string;
  resourceType?: string;
  resourceId?: string;
  outcome: "SUCCESS" | "FAILURE";
  statusCode: number;
  metadata?: Record<string, unknown>;
  createdAt: string;
};

type AuditResponse = {
  results: AuditActivity[];
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
};

const auditApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAuditActivities: builder.query<AuditResponse, Record<string, string | number | undefined>>({
      query: (params) => ({ url: "/audit-activities", params }),
      providesTags: ["AuditActivities"],
    }),
  }),
});

export const { useGetAuditActivitiesQuery } = auditApi;
