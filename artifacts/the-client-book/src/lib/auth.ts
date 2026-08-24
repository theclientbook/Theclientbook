// Auth state for cookie-based auth.
// Tokens themselves live in httpOnly cookies set by the backend (access_token, refresh_token).
// JS only tracks a non-sensitive "session marker" so the UI knows whether to redirect to /login.

const SESSION_KEY = "auth_session";

export function isAuthenticated(): boolean {
  return localStorage.getItem(SESSION_KEY) === "1";
}

export function markAuthenticated(): void {
  localStorage.setItem(SESSION_KEY, "1");
}

export function clearAuthToken(): void {
  localStorage.removeItem(SESSION_KEY);
  // Clean up legacy keys from the localStorage-token era so a stale token
  // can't leak into any old code path.
  localStorage.removeItem("auth_token");
  localStorage.removeItem("refresh_token");
}

// Legacy shims — kept temporarily so any unmigrated caller doesn't crash.
// They no-op for token storage (cookies handle it) but still flip the session marker.
export function setAuthToken(_token: string): void {
  markAuthenticated();
}
export function setRefreshToken(_token: string): void {
  // no-op: refresh token is httpOnly cookie
}
export function getAuthToken(): string | null {
  return null;
}
export function getRefreshToken(): string | null {
  return null;
}
