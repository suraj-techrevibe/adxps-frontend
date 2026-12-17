import { Asset } from "@/schemas/asset";
import { apiSlice } from "@workspace/store/api-slice";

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
    deleteAsset: builder.mutation<{ message: string }, { url: string }>({
      query: (body) => ({
        url: "/assets/delete",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useUploadAssetMutation, useUploadMultipleAssetsMutation, useDeleteAssetMutation } = assetApi;
