import { apiSlice } from "@workspace/store/api-slice";
import { PaginatedResponse } from "@workspace/types/response";
import {
  Agent,
  AgentActivity,
  AgentDirectorySummary,
  AgentOverview,
  AgentSession,
  AgentStatusEnum,
  ClientActivityItem,
  ClientActivityKind,
  ClientActivitySummary,
  MyClient,
  MyClientDetail,
} from "@workspace/types/user";

type AgentListParams = {
  search?: string;
  agentStatus?: AgentStatusEnum;
  page?: number;
  limit?: number;
};

type AgentActivityParams = {
  category?: string;
  action?: string;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
};

type AgentSessionParams = {
  activeOnly?: boolean;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
};

type MyClientsParams = {
  search?: string;
  page?: number;
  limit?: number;
};

type ClientActivityParams = {
  kind?: ClientActivityKind;
  source?: string;
  module?: string;
  from?: string;
  to?: string;
  page?: number;
  limit?: number;
};

const agentApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getAgents: builder.query<PaginatedResponse<Agent>, AgentListParams | void>({
      query: (params) => ({
        url: "/agents",
        params: params ?? undefined,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "Agent" as const,
                id,
              })),
              { type: "Agent", id: "PARTIAL-LIST" },
            ]
          : [{ type: "Agent", id: "PARTIAL-LIST" }],
    }),

    getAgentSummary: builder.query<AgentDirectorySummary, void>({
      query: () => "/agents/summary",
      providesTags: [{ type: "Agent", id: "SUMMARY" }],
    }),

    getAgentById: builder.query<AgentOverview, string>({
      query: (agentId) => `/agents/${agentId}`,
      providesTags: (_response, _error, agentId) => [
        { type: "Agent", id: agentId },
      ],
    }),

    updateAgentStatus: builder.mutation<
      Agent,
      { agentId: string; agentStatus: AgentStatusEnum }
    >({
      query: ({ agentId, agentStatus }) => ({
        url: `/agents/${agentId}/status`,
        method: "PATCH",
        body: { agentStatus },
      }),
      invalidatesTags: (_response, _error, { agentId }) => [
        { type: "Agent", id: agentId },
        { type: "Agent", id: "PARTIAL-LIST" },
        { type: "Agent", id: "SUMMARY" },
      ],
    }),

    getAgentActivities: builder.query<
      PaginatedResponse<AgentActivity>,
      { agentId: string; params?: AgentActivityParams }
    >({
      query: ({ agentId, params }) => ({
        url: `/agents/${agentId}/activities`,
        params,
      }),
      providesTags: (_response, _error, { agentId }) => [
        { type: "AgentActivities", id: agentId },
      ],
    }),

    getAgentSessions: builder.query<
      PaginatedResponse<AgentSession>,
      { agentId: string; params?: AgentSessionParams }
    >({
      query: ({ agentId, params }) => ({
        url: `/agents/${agentId}/sessions`,
        params,
      }),
      providesTags: (_response, _error, { agentId }) => [
        { type: "AgentSessions", id: agentId },
      ],
    }),

    getGlobalAgentActivities: builder.query<
      PaginatedResponse<AgentActivity>,
      (AgentActivityParams & { agentId?: string }) | void
    >({
      query: (params) => ({
        url: "/agent-activities",
        params: params ?? undefined,
      }),
      providesTags: [{ type: "AgentActivities", id: "PARTIAL-LIST" }],
    }),

    getMyAgentActivities: builder.query<
      PaginatedResponse<AgentActivity>,
      AgentActivityParams | void
    >({
      query: (params) => ({
        url: "/agents/me/activities",
        params: params ?? undefined,
      }),
      providesTags: [{ type: "AgentActivities", id: "ME" }],
    }),

    getMyAgentSessions: builder.query<
      PaginatedResponse<AgentSession>,
      AgentSessionParams | void
    >({
      query: (params) => ({
        url: "/agents/me/sessions",
        params: params ?? undefined,
      }),
      providesTags: [{ type: "AgentSessions", id: "ME" }],
    }),

    // --- Broker self-service ---------------------------------------------

    getMySummary: builder.query<ClientActivitySummary, void>({
      query: () => "/agents/me/summary",
      providesTags: [{ type: "MyClients", id: "SUMMARY" }],
    }),

    getMyClients: builder.query<PaginatedResponse<MyClient>, MyClientsParams | void>({
      query: (params) => ({
        url: "/agents/me/clients",
        params: params ?? undefined,
      }),
      providesTags: (response) =>
        response
          ? [
              ...response.results.map(({ id }) => ({
                type: "MyClients" as const,
                id,
              })),
              { type: "MyClients", id: "PARTIAL-LIST" },
            ]
          : [{ type: "MyClients", id: "PARTIAL-LIST" }],
    }),

    getMyClient: builder.query<
      MyClientDetail,
      { clientId: string; params?: ClientActivityParams }
    >({
      query: ({ clientId, params }) => ({
        url: `/agents/me/clients/${clientId}`,
        params,
      }),
      providesTags: (_response, _error, { clientId }) => [
        { type: "MyClients", id: clientId },
      ],
    }),

    getMyClientActivity: builder.query<
      PaginatedResponse<ClientActivityItem>,
      ClientActivityParams | void
    >({
      query: (params) => ({
        url: "/agents/me/client-activity",
        params: params ?? undefined,
      }),
      providesTags: [{ type: "ClientActivity", id: "PARTIAL-LIST" }],
    }),
  }),
});

export const {
  useGetAgentsQuery,
  useGetAgentSummaryQuery,
  useGetAgentByIdQuery,
  useUpdateAgentStatusMutation,
  useGetAgentActivitiesQuery,
  useGetAgentSessionsQuery,
  useGetGlobalAgentActivitiesQuery,
  useGetMyAgentActivitiesQuery,
  useGetMyAgentSessionsQuery,
  useGetMySummaryQuery,
  useGetMyClientsQuery,
  useLazyGetMyClientsQuery,
  useGetMyClientQuery,
  useGetMyClientActivityQuery,
} = agentApi;
