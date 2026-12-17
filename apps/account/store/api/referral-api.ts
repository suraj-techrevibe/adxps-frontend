import { apiSlice } from "@workspace/store/api-slice";

export interface ReferralInfo {
  referralCode: string;
  shareLink: string;
  summary: {
    totalReferredUsers: number;
    verifiedReferredUsers: number;
    pendingReferredUsers: number;
  };
}

const referralApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getMyReferral: builder.query<ReferralInfo, void>({
      query: () => ({
        url: "/referrals/me",
      }),
      providesTags: ["Referral"],
    }),
  }),
});

export const { useGetMyReferralQuery } = referralApi;
