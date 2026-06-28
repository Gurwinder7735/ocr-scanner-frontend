const V1 = "/api/v1";

export const API_ENDPOINTS = {
  auth: {
    login: `${V1}/auth/login`,
    logout: `${V1}/auth/logout`,
    refresh: `${V1}/auth/refresh`,
    me: `${V1}/auth/me`,
    register: `${V1}/auth/register`,
  },
  users: {
    list: `${V1}/users`,
    get: (id: string) => `${V1}/users/${id}`,
    update: (id: string) => `${V1}/users/${id}`,
    delete: (id: string) => `${V1}/users/${id}`,
    assignRoles: (id: string) => `${V1}/users/${id}/roles`,
  },
  health: "/health",
} as const;
