import { Asset } from "@/schemas/asset";
import { apiSlice } from "@workspace/store/api-slice";

const assetApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    uploadAsset: builder.mutation<Asset, FormData>({
      query: (body) => ({
        url: "/assets/upload",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useUploadAssetMutation } = assetApi;
