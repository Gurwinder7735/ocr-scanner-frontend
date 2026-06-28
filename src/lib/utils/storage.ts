import { STORAGE_KEYS } from "@/lib/constants/appConstants";

const isClient = typeof window !== "undefined";

function setCookie(name: string, value: string, days = 7): void {
  if (!isClient) return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict`;
}

function deleteCookie(name: string): void {
  if (!isClient) return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Strict`;
}

export const storage = {
  // ── Access token ─────────────────────────────────────────────────────────
  getAccessToken: (): string | null => {
    if (!isClient) return null;
    return window.localStorage.getItem(STORAGE_KEYS.accessToken);
  },
  setAccessToken: (token: string): void => {
    if (!isClient) return;
    window.localStorage.setItem(STORAGE_KEYS.accessToken, token);
    // Also set a cookie so Next.js middleware can read it for route protection
    setCookie(STORAGE_KEYS.accessToken, token, 1);
  },
  clearAccessToken: (): void => {
    if (!isClient) return;
    window.localStorage.removeItem(STORAGE_KEYS.accessToken);
    deleteCookie(STORAGE_KEYS.accessToken);
  },

  // ── Refresh token ─────────────────────────────────────────────────────────
  getRefreshToken: (): string | null => {
    if (!isClient) return null;
    return window.localStorage.getItem(STORAGE_KEYS.refreshToken);
  },
  setRefreshToken: (token: string): void => {
    if (!isClient) return;
    window.localStorage.setItem(STORAGE_KEYS.refreshToken, token);
  },
  clearRefreshToken: (): void => {
    if (!isClient) return;
    window.localStorage.removeItem(STORAGE_KEYS.refreshToken);
  },

  // ── Clear all ─────────────────────────────────────────────────────────────
  clearAll: (): void => {
    if (!isClient) return;
    window.localStorage.removeItem(STORAGE_KEYS.accessToken);
    window.localStorage.removeItem(STORAGE_KEYS.refreshToken);
    deleteCookie(STORAGE_KEYS.accessToken);
  },
};
