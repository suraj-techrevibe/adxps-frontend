// import { Mutex } from "async-mutex";
import {
  //   BaseQueryFn,
  createApi,
  //   FetchArgs,
  fetchBaseQuery,
  //   FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

// const mutex = new Mutex();

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  prepareHeaders: (headers) => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      headers.set("Authorization", `Bearer ${accessToken}`);
    }
    return headers;
  },
});

// const baseQueryWithReauth: BaseQueryFn<
//   string | FetchArgs,
//   unknown,
//   FetchBaseQueryError
// > = async (args, api, extraOptions) => {
//   await mutex.waitForUnlock();

//   let result = await baseQuery(args, api, extraOptions);

//   if (result.error && result.error.status === 401) {
//     if (!mutex.isLocked()) {
//       const release = await mutex.acquire();

//       try {
//         const refreshToken = localStorage.getItem("refreshToken");
//         const refreshResult = await baseQuery(
//           {
//             url: "/auth/refresh-token",
//             body: {
//               refreshToken,
//             },
//             method: "POST",
//           },
//           api,
//           extraOptions
//         );

//         if (refreshResult.data) {
//           const {
//             accessToken: newAcccessToken,
//             refreshToken: newRefreshToken,
//           } = refreshResult.data as RefreshTokenResult;
//           localStorage.setItem("accessToken", newAcccessToken);
//           localStorage.setItem("refreshToken", newRefreshToken);

//           result = await baseQuery(args, api, extraOptions);
//         } else {
//           localStorage.removeItem("accessToken");
//           localStorage.removeItem("refreshToken");
//           window.location.replace("/login");
//         }
//       } finally {
//         release();
//       }
//     } else {
//       await mutex.waitForUnlock();
//       result = await baseQuery(args, api, extraOptions);
//     }
//   }
//   return result;
// };

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: [],
  endpoints: () => ({}),
});
