import { Asset } from "@/schemas/asset";
import { apiSlice } from "@/store/slices/api-slice";

const assetApi = apiSlice.injectEndpoints({ overrideExisting: true,
  endpoints: (builder) => ({
    uploadAsset: builder.mutation<Asset, FormData>({
      query: (body) => ({
        url: "/assets/upload",
        method: "POST",
        body,
      }),
    }),
    uploadMultipleAssets: builder.mutation<Asset[], FormData>({
      query: (body) => ({
        url: "/assets/upload-multiple",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useUploadAssetMutation, useUploadMultipleAssetsMutation } = assetApi;
