const ADMIN_TOKEN_KEY = "admin_token";
const ADMIN_EXPIRES_KEY = "admin_token_expires_at";

const hasWindow = () => typeof window !== "undefined";

export const getAdminToken = (): string | null => {
  if (!hasWindow()) return null;
  return window.localStorage.getItem(ADMIN_TOKEN_KEY);
};

export const getAdminExpiresAt = (): string | null => {
  if (!hasWindow()) return null;
  return window.localStorage.getItem(ADMIN_EXPIRES_KEY);
};

export const setAdminSession = (token: string, expiresAt: string) => {
  if (!hasWindow()) return;
  window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
  window.localStorage.setItem(ADMIN_EXPIRES_KEY, expiresAt);
};

export const clearAdminSession = () => {
  if (!hasWindow()) return;
  window.localStorage.removeItem(ADMIN_TOKEN_KEY);
  window.localStorage.removeItem(ADMIN_EXPIRES_KEY);
};

export const isAdminSessionValid = () => {
  const token = getAdminToken();
  if (!token) return false;

  const expiresAt = getAdminExpiresAt();
  if (!expiresAt) return true;

  const expiresMs = Date.parse(expiresAt);
  if (Number.isNaN(expiresMs) || expiresMs <= Date.now()) {
    clearAdminSession();
    return false;
  }

  return true;
};

export const getAdminAuthHeaders = () => {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};
