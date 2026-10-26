import { apiSlice } from "../slices/api-slice";

export interface AgentFields {
  basic?: boolean;      // id, name, email, agentStatus, moduleId
  full?: boolean;       // all fields
  custom?: string[];    // specific fields
}

export interface UserFields {
  basic?: boolean;      // id, name, email, phone, agentId
  full?: boolean;       // all fields
  custom?: string[];    // specific fields
}

export const agentApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    // Agent Management - Optimized with field selection
    getAgentsByAdmin: builder.query({
      query: (params) => {
        const { fields, ...queryParams } = params;
        const urlParams = new URLSearchParams(queryParams as any);
        
        // Add field selection to query params
        if (fields?.basic) urlParams.set('fields', 'basic');
        else if (fields?.full) urlParams.set('fields', 'full');
        else if (fields?.custom) urlParams.set('fields', fields.custom.join(','));
        
        return {
          url: "/agents",
          params: Object.fromEntries(urlParams),
        };
      },
      providesTags: ["Agent"],
    }),

    getAgentsByModule: builder.query({
      query: (params) => {
        const { fields, ...queryParams } = params;
        const urlParams = new URLSearchParams(queryParams as any);
        
        if (fields?.basic) urlParams.set('fields', 'basic');
        else if (fields?.full) urlParams.set('fields', 'full');
        else if (fields?.custom) urlParams.set('fields', fields.custom.join(','));
        
        return {
          url: "/agents/module",
          params: Object.fromEntries(urlParams),
        };
      },
      providesTags: ["Agent"],
    }),

    getAgentById: builder.query({
      query: ({ agentId, fields }) => {
        const urlParams = new URLSearchParams();
        if (fields?.basic) urlParams.set('fields', 'basic');
        else if (fields?.full) urlParams.set('fields', 'full');
        else if (fields?.custom) urlParams.set('fields', fields.custom.join(','));
        
        return {
          url: `/agents/${agentId}`,
          params: Object.fromEntries(urlParams),
        };
      },
      providesTags: ["Agent"],
    }),

    createAgent: builder.mutation({
      query: (agentData) => ({
        url: "/agents",
        method: "POST",
        body: agentData,
      }),
      invalidatesTags: ["Agent", "Hierarchy", "Users"],
    }),

    getMyReferrals: builder.query<any, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 20 } = {}) => `/agents/referrals?page=${page}&limit=${limit}`,
      providesTags: ["Agent"],
    }),

    createReferral: builder.mutation<any, { name: string; email: string; phone: string; source: "FORM" | "INVITE" }>({
      query: (data) => ({
        url: "/agents/referrals",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Agent"],
    }),

    updateAgent: builder.mutation({
      query: ({ agentId, data }) => ({
        url: `/agents/${agentId}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Agent", "Hierarchy", "Users"],
    }),

    updateAgentStatus: builder.mutation({
      query: ({ agentId, status }) => ({
        url: `/agents/${agentId}/status`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Agent", "Hierarchy", "Users"],
    }),

    deleteAgent: builder.mutation({
      query: (agentId) => ({
        url: `/agents/${agentId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Agent", "Hierarchy", "Users"],
    }),

    // User Management
    assignUserToAgent: builder.mutation({
      query: (params) => ({
        url: "/agents/assign-user",
        method: "POST",
        body: params,
      }),
      invalidatesTags: ["Users", "Agent", "Hierarchy"],
    }),

    removeUserFromAgent: builder.mutation({
      query: ({ userId, agentId }) => ({
        url: `/agents/${agentId}/remove-user/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users", "Agent", "Hierarchy"],
    }),

    // Analytics
    getHierarchyStats: builder.query({
      query: (params) => ({
        url: "/agents/hierarchy-stats",
        params,
      }),
      providesTags: ["Hierarchy"],
    }),

    getAgentPerformance: builder.query({
      query: ({ agentId, timeframe }) => ({
        url: `/agents/${agentId}/performance`,
        params: { timeframe },
      }),
      providesTags: ["Hierarchy"],
    }),

    getModuleDistribution: builder.query({
      query: ({ moduleId }) => `/agents/module-distribution/${moduleId}`,
      providesTags: ["Hierarchy"],
    }),

    // Bulk Operations
    bulkUpdateAgentStatus: builder.mutation({
      query: (params) => ({
        url: "/agents/bulk-status",
        method: "PATCH",
        body: params,
      }),
      invalidatesTags: ["Agent"],
    }),

    bulkAssignUsersToAgent: builder.mutation({
      query: (params) => ({
        url: "/agents/bulk-assign",
        method: "POST",
        body: params,
      }),
      invalidatesTags: ["User", "Agent"],
    }),

    // Search and Activity
    searchAgents: builder.query({
      query: (params) => ({
        url: "/agents/search",
        params,
      }),
      providesTags: ["Agent"],
    }),

    getAgentActivityLog: builder.query({
      query: (params) => ({
        url: `/agents/${params.agentId}/activity`,
        params: {
          page: params.page,
          limit: params.limit,
        },
      }),
      providesTags: ["Agent"],
    }),
  }),
});

export const {
  // Agent Management
  useGetAgentsByAdminQuery,
  useGetAgentsByModuleQuery,
  useGetAgentByIdQuery,
  useCreateAgentMutation,
  useGetMyReferralsQuery,
  useCreateReferralMutation,
  useUpdateAgentMutation,
  useUpdateAgentStatusMutation,
  useDeleteAgentMutation,

  // User Management
  useAssignUserToAgentMutation,
  useRemoveUserFromAgentMutation,

  // Analytics
  useGetHierarchyStatsQuery,
  useGetAgentPerformanceQuery,
  useGetModuleDistributionQuery,

  // Bulk Operations
  useBulkUpdateAgentStatusMutation,
  useBulkAssignUsersToAgentMutation,

  // Search and Activity
  useSearchAgentsQuery,
  useGetAgentActivityLogQuery,
} = agentApi;
