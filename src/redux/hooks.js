// ─────────────────────────────────────────────────────────────────────────────
// src/redux/hooks.js
// Central Redux hooks & RTK Query hook re-exports.
// ─────────────────────────────────────────────────────────────────────────────

import { useDispatch, useSelector } from "react-redux";

export const useAppDispatch = () => useDispatch();
export const useAppSelector = (selector) => useSelector(selector);

export { useGetDashboardOverviewQuery } from "./api/dashboardApi";
export { useGetUsersQuery, useUpdateUserMutation } from "./api/usersApi";
export {
  useGetBusinessesQuery,
  useAddBusinessMutation,
  useUpdateBusinessMutation,
} from "./api/businessesApi";
export {
  useGetStaffQuery,
  useAddStaffMutation,
  useUpdateStaffMutation,
} from "./api/staffApi";
export { useGetEventsQuery, useAddEventMutation } from "./api/eventsApi";
export {
  useGetSupervisorsQuery,
  useAddSupervisorMutation,
  useUpdateSupervisorMutation,
} from "./api/supervisorsApi";
export {
  useGetAttendanceQuery,
  useCorrectAttendanceMutation,
  useGetPromotionsQuery,
  useAddPromotionMutation,
  useGetPaymentsQuery,
  useAddPaymentMutation,
  useGetGroupsQuery,
  useAddGroupMutation,
  useGetReportsQuery,
} from "./api/operationsApi";
