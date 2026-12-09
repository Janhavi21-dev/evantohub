import { lazy } from "react";

export const DashboardPage    = lazy(() => import("../pages/Dashboard"));
export const UsersPage        = lazy(() => import("../pages/Users"));
export const BusinessesPage   = lazy(() => import("../pages/Businesses"));
export const StaffPage        = lazy(() => import("../pages/Staff"));
export const EventsPage       = lazy(() => import("../pages/Events"));
export const LiveTrackingPage = lazy(() => import("../pages/LiveTracking"));
export const SupervisorsPage  = lazy(() => import("../pages/Supervisors"));
export const AttendancePage   = lazy(() => import("../pages/Attendance"));
export const PromotionsPage   = lazy(() => import("../pages/Promotions"));
export const PaymentsPage     = lazy(() => import("../pages/Payments"));
export const GroupsPage       = lazy(() => import("../pages/Groups"));
export const ReportsPage      = lazy(() => import("../pages/Reports"));
export const SettingsPage     = lazy(() => import("../pages/Settings"));
