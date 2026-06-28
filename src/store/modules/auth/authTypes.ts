import type { User } from "@/types/models/User";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
}

/** Shape of the `data` field returned by POST /api/v1/auth/login */
export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

/** Normalised auth state stored in Redux — camelCase for JS conventions */
export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
