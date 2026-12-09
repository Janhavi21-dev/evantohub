// ─────────────────────────────────────────────────────────────────────────────
// src/redux/authSlice.js
// Handles admin email/password authentication & persisted session state.
// Automatically switches to live API once VITE_API_BASE_URL is provided.
// ─────────────────────────────────────────────────────────────────────────────

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiUrl, isApiConfigured } from "./apiClient";

const USER_KEY = "adminUser";
const TOKEN_KEY = "adminToken";

export function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const loginThunk = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      return rejectWithValue("Please enter a valid email address.");
    }
    if (!password || password.length < 4) {
      return rejectWithValue("Please enter your password.");
    }

    // Live API path (used as soon as VITE_API_BASE_URL is configured)
    if (isApiConfigured) {
      try {
        const res = await fetch(apiUrl("/api/v1/admin/login"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: trimmedEmail, password }),
        });

        const data = await res.json().catch(() => null);
        if (!res.ok) {
          throw new Error(data?.message || data?.error || `Login failed (${res.status})`);
        }

        const token = data?.token ?? data?.data?.token ?? "session-active";
        const rawUser = data?.data?.user ?? data?.data ?? data?.user ?? {};
        const user = {
          id: rawUser?._id ?? rawUser?.id ?? "admin-1",
          name: rawUser?.name || rawUser?.fullname || "Riya Mehta",
          email: rawUser?.email || trimmedEmail,
          role: rawUser?.role || "Administrator",
        };

        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        return { user, token };
      } catch (err) {
        return rejectWithValue(err.message || "Unable to sign in.");
      }
    }

    // UI preview mode (until backend API endpoints are connected)
    await new Promise((r) => setTimeout(r, 350));
    const displayName =
      trimmedEmail.split("@")[0]?.replace(/[._-]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()) || "Riya Mehta";

    const user = {
      id: "admin-1",
      name: trimmedEmail.toLowerCase().includes("admin") ? "Riya Mehta" : displayName,
      email: trimmedEmail,
      role: "Administrator",
    };
    const token = "ui-preview-token";
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return { user, token };
  }
);

const storedToken = localStorage.getItem(TOKEN_KEY);
const storedUser = readStoredUser();

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedUser,
    token: storedToken,
    isAuthenticated: Boolean(storedToken),
    status: "idle",
    error: null,
  },
  reducers: {
    logout(state) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.status = "idle";
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? action.error.message;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
