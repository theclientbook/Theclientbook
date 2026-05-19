import { clearAuthToken, isAuthenticated } from "./auth";

const API_URL = import.meta.env.VITE_API_URL as string;

let refreshPromise: Promise<boolean> | null = null;

async function callRefresh(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    return res.ok;
  } catch {
    return false;
  }
}

function singleFlightRefresh(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = callRefresh().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

export type ApiFetchOptions = RequestInit & {
  skipAuth?: boolean;
  onSessionExpired?: () => void;
};

export function redirectToLoginOnExpired() {
  if (typeof window === "undefined") return;
  const here = window.location.pathname + window.location.search;
  try {
    sessionStorage.setItem("post_login_redirect", here);
  } catch {
    // ignore
  }
  window.location.href = "/login";
}

export async function apiFetch(input: string, opts: ApiFetchOptions = {}): Promise<Response> {
  const { skipAuth, onSessionExpired = redirectToLoginOnExpired, ...init } = opts;
  const url = input.startsWith("http") ? input : `${API_URL}${input}`;
  const fetchOpts: RequestInit = { ...init, credentials: "include" };

  let res = await fetch(url, fetchOpts);
  if (res.status !== 401 || skipAuth) return res;

  // 401 → try single-flight refresh, then retry once.
  if (!isAuthenticated()) {
    onSessionExpired();
    return res;
  }

  const refreshed = await singleFlightRefresh();
  if (!refreshed) {
    clearAuthToken();
    onSessionExpired();
    return res;
  }

  res = await fetch(url, fetchOpts);
  if (res.status === 401) {
    clearAuthToken();
    onSessionExpired();
  }
  return res;
}
