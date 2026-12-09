// ─────────────────────────────────────────────────────────────────────────────
// src/redux/api/apiSlice.js
// Central RTK Query base API slice. Plug backend endpoints into feature APIs.
// ─────────────────────────────────────────────────────────────────────────────

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE } from "../apiClient";

export function unwrapData(response) {
  if (!response) return response;
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.docs)) return response.data.docs;
  if (Array.isArray(response?.data?.items)) return response.data.items;
  if (Array.isArray(response?.results)) return response.results;
  return response;
}

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE,
    credentials: "include",
    prepareHeaders: (headers, { getState }) => {
      const token = getState()?.auth?.token || localStorage.getItem("adminToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: [
    "Dashboard",
    "Users",
    "Businesses",
    "Staff",
    "Events",
    "Tracking",
    "Supervisors",
    "Attendance",
    "Promotions",
    "Payments",
    "Groups",
    "Reports",
  ],
  endpoints: () => ({}),
});
