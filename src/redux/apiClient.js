// ─────────────────────────────────────────────────────────────────────────────
// src/redux/apiClient.js
// Central fetch wrapper ready for backend API integration.
// ─────────────────────────────────────────────────────────────────────────────

const BASE =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_BASE ||
  import.meta.env.VITE_BACKEND_URL ||
  "";

let API_BASE = BASE.endsWith("/api/v1") ? BASE.slice(0, -7) : BASE;
if (API_BASE.endsWith("/")) {
  API_BASE = API_BASE.slice(0, -1);
}

export { API_BASE };
export const isApiConfigured = Boolean(API_BASE);

export function apiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE}${normalizedPath}`;
}

export function authHeaders(extraHeaders = {}) {
  const token = localStorage.getItem("adminToken");
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extraHeaders,
  };
}

export async function apiRequest(path, options = {}) {
  const { headers, body, ...rest } = options;
  const method = (rest.method || "GET").toUpperCase();
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  const res = await fetch(apiUrl(path), {
    ...rest,
    method,
    body,
    headers: authHeaders({
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...headers,
    }),
  });

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json().catch(() => null)
    : await res.text().catch(() => null);

  if (!res.ok) {
    const err = new Error(data?.message || data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }

  return data;
}
