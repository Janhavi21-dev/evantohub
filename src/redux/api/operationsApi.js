import { apiSlice } from "./apiSlice";

export const operationsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAttendance: builder.query({
      query: (params) => ({ url: "/api/v1/attendance", params }),
      providesTags: ["Attendance"],
    }),
    correctAttendance: builder.mutation({
      query: (body) => ({
        url: "/api/v1/attendance/correct",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Attendance"],
    }),
    getPromotions: builder.query({
      query: (params) => ({ url: "/api/v1/promotions", params }),
      providesTags: ["Promotions"],
    }),
    addPromotion: builder.mutation({
      query: (body) => ({
        url: "/api/v1/promotions",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Promotions"],
    }),
    getPayments: builder.query({
      query: (params) => ({ url: "/api/v1/payments", params }),
      providesTags: ["Payments"],
    }),
    addPayment: builder.mutation({
      query: (body) => ({
        url: "/api/v1/payments",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Payments"],
    }),
    getGroups: builder.query({
      query: (params) => ({ url: "/api/v1/groups", params }),
      providesTags: ["Groups"],
    }),
    addGroup: builder.mutation({
      query: (body) => ({
        url: "/api/v1/groups",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Groups"],
    }),
    getReports: builder.query({
      query: (params) => ({ url: "/api/v1/reports", params }),
      providesTags: ["Reports"],
    }),
  }),
});

export const {
  useGetAttendanceQuery,
  useCorrectAttendanceMutation,
  useGetPromotionsQuery,
  useAddPromotionMutation,
  useGetPaymentsQuery,
  useAddPaymentMutation,
  useGetGroupsQuery,
  useAddGroupMutation,
  useGetReportsQuery,
} = operationsApi;
