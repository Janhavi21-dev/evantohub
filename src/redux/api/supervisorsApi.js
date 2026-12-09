import { apiSlice } from "./apiSlice";

export const supervisorsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getSupervisors: builder.query({
      query: (params) => ({ url: "/api/v1/supervisors", params }),
      providesTags: ["Supervisors"],
    }),
    addSupervisor: builder.mutation({
      query: (body) => ({
        url: "/api/v1/supervisors",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Supervisors"],
    }),
    updateSupervisor: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/api/v1/supervisors/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Supervisors"],
    }),
  }),
});

export const {
  useGetSupervisorsQuery,
  useAddSupervisorMutation,
  useUpdateSupervisorMutation,
} = supervisorsApi;
