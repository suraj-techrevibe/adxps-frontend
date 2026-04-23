import { Asset } from "@/schemas/asset";
import { ContactFormData } from "@/schemas/contact-us";
import { apiSlice } from "@/store/slices/api-slice";

const contactUsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        sendMessage: builder.mutation<void, ContactFormData>({
            query: (body) => ({
                url: "/events/contact-messages",
                method: "POST",
                body,
            }),
        }),
    }),
});

export const { useSendMessageMutation } = contactUsApi;
