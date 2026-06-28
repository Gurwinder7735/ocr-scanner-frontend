import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { API_RETRY_COUNT, API_TIMEOUT_MS } from "@/lib/constants/apiConstants";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { attachRequestInterceptor, attachResponseInterceptor } from "@/lib/api/interceptors";
import type { BackendResponse } from "@/types/api.types";

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const axiosInstance = axios.create({
  baseURL,
  timeout: API_TIMEOUT_MS,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

const refreshToken = async (): Promise<string | null> => {
  try {
    const { storage } = await import("@/lib/utils/storage");
    const storedRefresh = storage.getRefreshToken();
    if (!storedRefresh) return null;

    const response = await axios.post<BackendResponse<{ access_token: string; refresh_token: string }>>(
      `${baseURL}${API_ENDPOINTS.auth.refresh}`,
      { refresh_token: storedRefresh },
    );

    if (response.data.success && response.data.data) {
      storage.setRefreshToken(response.data.data.refresh_token);
      return response.data.data.access_token;
    }
    return null;
  } catch {
    return null;
  }
};

attachRequestInterceptor(axiosInstance);
attachResponseInterceptor(axiosInstance, refreshToken);

// Network-error retry (no response from server)
axiosInstance.interceptors.response.use(undefined, async (error: AxiosError) => {
  const config = error.config as (AxiosRequestConfig & { _retryCount?: number }) | undefined;
  if (!config || error.response) {
    return Promise.reject(error);
  }
  config._retryCount = (config._retryCount ?? 0) + 1;
  if (config._retryCount > API_RETRY_COUNT) {
    return Promise.reject(error);
  }
  await new Promise((resolve) => setTimeout(resolve, 500 * config._retryCount!));
  return axiosInstance(config);
});

/**
 * Makes a typed API request and unwraps the backend `{ success, message, data }` envelope.
 * Throws an Error with `message` from the backend when `success === false`.
 */
export const apiRequest = async <T>(config: AxiosRequestConfig): Promise<T> => {
  const response: AxiosResponse<BackendResponse<T>> = await axiosInstance.request<BackendResponse<T>>(config);
  const body = response.data;

  if (!body.success) {
    throw new Error(body.message ?? "Request failed");
  }

  return body.data as T;
};

export default axiosInstance;
