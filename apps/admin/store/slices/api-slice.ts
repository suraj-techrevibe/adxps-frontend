import { Mutex } from "async-mutex";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import { Tokens } from "@workspace/types/auth";
import { ApiErrorResponse } from "@workspace/types/response";

const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_DOMAIN_API,
  prepareHeaders: (headers) => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      headers.set("Authorization", `Bearer ${accessToken}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  await mutex.waitForUnlock();

  let result = await baseQuery(args, api, extraOptions);

  if (
    result.error &&
    result.error.status === 401 &&
    (result.error?.data as ApiErrorResponse["data"])?.message ===
      "Token expired"
  ) {
    if (!mutex.isLocked()) {
      const release = await mutex.acquire();

      try {
        const refreshToken = localStorage.getItem("refreshToken");
        const refreshResult = await baseQuery(
          {
            url: "/auth/refresh-token",
            body: {
              refreshToken,
            },
            method: "POST",
          },
          api,
          extraOptions
        );

        if (refreshResult.data) {
          const { access: newAcccessToken, refresh: newRefreshToken } =
            refreshResult.data as Tokens;
          localStorage.setItem("accessToken", newAcccessToken.token);
          localStorage.setItem("refreshToken", newRefreshToken.token);

          result = await baseQuery(args, api, extraOptions);
        } else {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          window.location.replace(
            `${process.env.NEXT_PUBLIC_DOMAIN_AUTH!}/login`
          );
        }
      } finally {
        release();
      }
    } else {
      await mutex.waitForUnlock();
      result = await baseQuery(args, api, extraOptions);
    }
  }
  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Profile",
    "RemitCurrencies",
    "TravelFlightDeals",
    "Events",
    "EventBookings",
    "Users",
  ],
  endpoints: () => ({}),
});
