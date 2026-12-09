import { apiSlice } from "./apiSlice";

export const eventsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getEvents: builder.query({
      query: (params) => ({ url: "/api/v1/events", params }),
      providesTags: ["Events"],
    }),
    addEvent: builder.mutation({
      query: (body) => ({
        url: "/api/v1/events",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Events", "Dashboard"],
    }),
  }),
});

export const { useGetEventsQuery, useAddEventMutation } = eventsApi;
