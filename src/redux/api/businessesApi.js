import { apiSlice } from "./apiSlice";

export const businessesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getBusinesses: builder.query({
      query: (params) => ({ url: "/api/v1/businesses", params }),
      providesTags: ["Businesses"],
    }),
    addBusiness: builder.mutation({
      query: (body) => ({
        url: "/api/v1/businesses",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Businesses"],
    }),
    updateBusiness: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/api/v1/businesses/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Businesses"],
    }),
  }),
});

export const {
  useGetBusinessesQuery,
  useAddBusinessMutation,
  useUpdateBusinessMutation,
} = businessesApi;
