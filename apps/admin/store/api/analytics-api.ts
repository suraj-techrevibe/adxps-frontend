import { apiSlice } from "@/store/slices/api-slice";

export interface AnalyticsData {
  period: string;
  totals: {
    events: number;
    flights: number;
    packages: number;
    appointments: number;
    instructors: number;
    taxExperts: number;
    taxFilings: number;
  };
  revenue: {
    events: number;
    travel: number;
  };
  recentActivity: {
    eventBookings: Array<{
      referenceNumber: string;
      customer?: { name: string };
      totalAmount: number;
    }>;
    travelBookings: Array<{
      referenceNumber: string;
      firstName: string;
      lastName: string;
      payment?: { amount: number };
    }>;
  };
}

export type EventAnalyticsPeriod = "7d" | "30d" | "90d" | "1y";

export interface EventAnalyticsRequest {
  period: EventAnalyticsPeriod;
  eventId?: string;
}

export interface EventAnalyticsStatusItem {
  status: string;
  count: number;
  totalRevenue: number;
}

export interface EventAnalyticsDayItem {
  date: string;
  count: number;
  revenue: number;
}

export interface EventAnalyticsEventItem {
  eventId: string;
  title: string;
  organizerName: string;
  paidBookings: number;
  revenue: number;
}

export interface EventAnalyticsLatestEventItem extends EventAnalyticsEventItem {
  createdAt: string;
  status: string;
}

export interface EventAnalyticsPaymentMethodItem {
  method: string;
  count: number;
}

export interface EventAnalyticsData {
  period: EventAnalyticsPeriod;
  totalBookings: number;
  paidBookings: number;
  totalRevenue: number;
  revenueByStatus: EventAnalyticsStatusItem[];
  bookingsByDay: EventAnalyticsDayItem[];
  latestEvents: EventAnalyticsLatestEventItem[];
  topRevenueEvents: EventAnalyticsEventItem[];
  paymentMethods: EventAnalyticsPaymentMethodItem[];
  eventOptions: EventAnalyticsEventItem[];
}

export interface TravelAnalyticsData {
  period: string;
  flightBookings: Array<{ _id: string; count: number; revenue: number }>;
  packageBookings: Array<{ _id: string; count: number; revenue: number }>;
  flightPaymentStatus: Array<{ _id: string; count: number }>;
  packagePaymentStatus: Array<{ _id: string; count: number }>;
}

export interface ConsultAnalyticsData {
  period: string;
  appointmentBookings: Array<{ _id: string; count: number }>;
  instructorBookings: Array<{ _id: string; count: number }>;
  appointmentPaymentStatus: Array<{ _id: string; count: number }>;
  instructorPaymentStatus: Array<{ _id: string; count: number }>;
}

export interface TaxationAnalyticsData {
  period: string;
  taxExpertBookings: Array<{ _id: string; count: number }>;
  taxFilings: Array<{ _id: string; count: number }>;
  taxExpertPaymentStatus: Array<{ _id: string; count: number }>;
  taxFilingPaymentStatus: Array<{ _id: string; count: number }>;
}

const analyticsApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    getDashboardAnalytics: builder.query<AnalyticsData, string | void>({
      query: (period) => ({
        url: `/analytics/dashboard${period ? `?period=${period}` : ""}`,
      }),
      providesTags: ["Analytics"],
    }),

    getEventAnalytics: builder.query<EventAnalyticsData, EventAnalyticsRequest>({
      query: ({ period, eventId }) => {
        const params = new URLSearchParams({ period });
        if (eventId) {
          params.set("eventId", eventId);
        }
        return { url: `/analytics/events/analytics?${params.toString()}` };
      },
      providesTags: ["Analytics"],
    }),

    getTravelAnalytics: builder.query<TravelAnalyticsData, string | void>({
      query: (period) => ({
        url: `/analytics/travel/analytics${period ? `?period=${period}` : ""}`,
      }),
      providesTags: ["Analytics"],
    }),

    getConsultAnalytics: builder.query<ConsultAnalyticsData, string | void>({
      query: (period) => ({
        url: `/analytics/consult/analytics${period ? `?period=${period}` : ""}`,
      }),
      providesTags: ["Analytics"],
    }),

    getTaxationAnalytics: builder.query<TaxationAnalyticsData, string | void>({
      query: (period) => ({
        url: `/analytics/taxation/analytics${period ? `?period=${period}` : ""}`,
      }),
      providesTags: ["Analytics"],
    }),
  }),
});

export const {
  useGetDashboardAnalyticsQuery,
  useLazyGetDashboardAnalyticsQuery,
  useGetEventAnalyticsQuery,
  useLazyGetEventAnalyticsQuery,
  useGetTravelAnalyticsQuery,
  useLazyGetTravelAnalyticsQuery,
  useGetConsultAnalyticsQuery,
  useLazyGetConsultAnalyticsQuery,
  useGetTaxationAnalyticsQuery,
  useLazyGetTaxationAnalyticsQuery,
} = analyticsApi;