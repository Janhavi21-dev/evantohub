import { apiSlice } from "./apiSlice";

export const staffApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getStaff: builder.query({
      query: (params) => ({ url: "/api/v1/staff", params }),
      providesTags: ["Staff"],
    }),
    addStaff: builder.mutation({
      query: (body) => ({
        url: "/api/v1/staff",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Staff"],
    }),
    updateStaff: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/api/v1/staff/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Staff"],
    }),
  }),
});

export const {
  useGetStaffQuery,
  useAddStaffMutation,
  useUpdateStaffMutation,
} = staffApi;
