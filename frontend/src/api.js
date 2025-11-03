import { tokenStore } from "./tokenStore.js";

const BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5002/api"
).replace(/\/$/, "");

async function request(path, { method = "GET", body, headers = {} } = {}) {
  const token = await tokenStore.get();
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
  });

  const isJSON = res.headers.get("Content-Type")?.includes("application/json");
  const data = isJSON ? await res.json().catch(() => ({})) : await res.text();

  if (!res.ok)
    throw new Error((isJSON && data?.message) || `HTTP ${res.status}`);
  return data;
}

export const api = {
  login: (email, password) =>
    request("/auth/login", { method: "POST", body: { email, password } }),
  me: () => request("/auth/me"),
  forgot: (email) =>
    request("/auth/forgot-password", { method: "POST", body: { email } }),
  reset: (token, password) =>
    request(`/auth/reset-password/${token}`, {
      method: "POST",
      body: { password },
    }),
};
