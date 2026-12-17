import { apiSlice } from "@workspace/store/api-slice";

export interface AnalyticsTotals {
  events: number;
  flights: number;
  packages: number;
  appointments: number;
  instructors: number;
  taxExperts: number;
  taxFilings: number;
}

export interface AnalyticsRevenue {
  events: number;
  travel: number;
  consult: number;
  taxation: number;
  total: number;
}

export interface AnalyticsPaidCounts {
  events: number;
  travel: number;
  consult: number;
  taxation: number;
}

export interface AnalyticsPaymentStatusItem {
  status: string;
  count: number;
}

export interface AnalyticsModulePaymentStatus {
  events: AnalyticsPaymentStatusItem[];
  travel: AnalyticsPaymentStatusItem[];
  consult: AnalyticsPaymentStatusItem[];
  taxation: AnalyticsPaymentStatusItem[];
}

export interface AnalyticsDayItem {
  date: string;
  events: number;
  travel: number;
  consult: number;
  taxation: number;
}

export interface AnalyticsRecentItem {
  id: string;
  type: "EVENT" | "TRAVEL" | "CONSULT" | "TAXATION";
  title: string;
  referenceNumber: string;
  customerName: string;
  amount: number;
  createdAt: string;
}

export interface AnalyticsData {
  period: string;
  totals: AnalyticsTotals;
  revenue: AnalyticsRevenue;
  paid?: AnalyticsPaidCounts;
  previous?: {
    totals: AnalyticsTotals;
    revenue: AnalyticsRevenue;
  };
  bookingsByDay?: AnalyticsDayItem[];
  paymentStatus?: AnalyticsModulePaymentStatus;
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
    items?: AnalyticsRecentItem[];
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
  netRevenue: number;
  revenueByStatus: EventAnalyticsStatusItem[];
  bookingsByDay: EventAnalyticsDayItem[];
  latestEvents: EventAnalyticsLatestEventItem[];
  topRevenueEvents: EventAnalyticsEventItem[];
  paymentMethods: EventAnalyticsPaymentMethodItem[];
  eventOptions: EventAnalyticsEventItem[];
}

export interface TravelAnalyticsDayItem {
  _id: {
    year: number;
    month: number;
    day: number;
  };
  flightCount?: number;
  flightRevenue?: number;
  packageCount?: number;
  packageRevenue?: number;
}

export interface TravelAnalyticsData {
  period: string;
  flightBookings: Array<{ _id: string; count: number; revenue: number }>;
  packageBookings: Array<{ _id: string; count: number; revenue: number }>;
  travelBookingsByDay?: TravelAnalyticsDayItem[];
  packageBookingsByDay?: TravelAnalyticsDayItem[];
  flightPaymentStatus: Array<{ _id: string; count: number }>;
  packagePaymentStatus: Array<{ _id: string; count: number }>;
}

export interface ConsultAnalyticsDayItem {
  _id: {
    year: number;
    month: number;
    day: number;
  };
  appointmentCount?: number;
  instructorCount?: number;
}

export interface ConsultAnalyticsData {
  period: string;
  appointmentBookings: Array<{ _id: string; count: number }>;
  instructorBookings: Array<{ _id: string; count: number }>;
  appointmentServices?: Array<{ _id: string; count: number }>;
  instructorServices?: Array<{ _id: string; count: number }>;
  appointmentBookingsByDay?: ConsultAnalyticsDayItem[];
  instructorBookingsByDay?: ConsultAnalyticsDayItem[];
  appointmentPaymentStatus: Array<{ _id: string; count: number }>;
  instructorPaymentStatus: Array<{ _id: string; count: number }>;
}

export interface TaxationAnalyticsDayItem {
  _id: {
    year: number;
    month: number;
    day: number;
  };
  taxExpertCount?: number;
  taxFilingCount?: number;
}

export interface TaxationAnalyticsData {
  period: string;
  taxExpertBookings: Array<{ _id: string; count: number }>;
  taxFilings: Array<{ _id: string; count: number }>;
  taxExpertBookingsByDay?: TaxationAnalyticsDayItem[];
  taxFilingsByDay?: TaxationAnalyticsDayItem[];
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
