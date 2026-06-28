import { call, put, takeLatest } from "redux-saga/effects";
import { notification } from "antd";
import { apiRequest } from "@/lib/api/axiosInstance";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { storage } from "@/lib/utils/storage";
import {
  loginFailure,
  loginRequest,
  loginSuccess,
  logoutFailure,
  logoutRequest,
  logoutSuccess,
  registerFailure,
  registerRequest,
  registerSuccess,
} from "./authSlice";
import type { AuthResponse, AuthTokens, LoginPayload, RegisterPayload } from "./authTypes";
import type { User } from "@/types/models/User";

function* loginWorker(action: { type: string; payload: LoginPayload }) {
  try {
    const tokens: AuthTokens = yield call(apiRequest<AuthTokens>, {
      url: API_ENDPOINTS.auth.login,
      method: "POST",
      data: action.payload,
    });

    storage.setAccessToken(tokens.access_token);
    storage.setRefreshToken(tokens.refresh_token);

    const user: User = yield call(apiRequest<User>, {
      url: API_ENDPOINTS.auth.me,
      method: "GET",
    });

    const authResponse: AuthResponse = {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token,
      user,
    };

    yield put(loginSuccess(authResponse));
    notification.success({ message: "Welcome back!", description: `Signed in as ${user.email}` });
    // Redirect handled by the login page useEffect watching isAuthenticated
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    yield put(loginFailure(message));
    notification.error({ message: "Sign in failed", description: message });
  }
}

function* registerWorker(action: { type: string; payload: RegisterPayload }) {
  try {
    yield call(apiRequest, {
      url: API_ENDPOINTS.auth.register,
      method: "POST",
      data: { email: action.payload.email, password: action.payload.password },
    });
    yield put(registerSuccess());
    notification.success({
      message: "Account created!",
      description: "You can now sign in with your credentials.",
    });
    // Redirect to login after a short delay so the user sees the success message
    yield call(
      () =>
        new Promise<void>((resolve) => {
          setTimeout(() => {
            if (typeof window !== "undefined") window.location.href = "/login";
            resolve();
          }, 1500);
        }),
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Registration failed";
    yield put(registerFailure(message));
    notification.error({ message: "Registration failed", description: message });
  }
}

function* logoutWorker() {
  try {
    // Notify backend (fire-and-forget — don't fail if it errors)
    try {
      yield call(apiRequest, { url: API_ENDPOINTS.auth.logout, method: "POST" });
    } catch {
      // Ignore — tokens are cleared client-side regardless
    }
    storage.clearAll();
    yield put(logoutSuccess());
    notification.success({ message: "Signed out successfully" });
    if (typeof window !== "undefined") window.location.href = "/login";
  } catch (error) {
    const message = error instanceof Error ? error.message : "Logout failed";
    yield put(logoutFailure(message));
  }
}

export function* authSaga() {
  yield takeLatest(loginRequest.type, loginWorker);
  yield takeLatest(registerRequest.type, registerWorker);
  yield takeLatest(logoutRequest.type, logoutWorker);
}
