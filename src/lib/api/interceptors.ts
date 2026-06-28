import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { storage } from "@/lib/utils/storage";

export const attachRequestInterceptor = (api: AxiosInstance): void => {
  api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = storage.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
};

export const attachResponseInterceptor = (
  api: AxiosInstance,
  refreshToken: () => Promise<string | null>,
): void => {
  api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config;
      if (
        error.response?.status === 401 &&
        originalRequest &&
        !(originalRequest as InternalAxiosRequestConfig & { _retry?: boolean })._retry
      ) {
        (originalRequest as InternalAxiosRequestConfig & { _retry?: boolean })._retry = true;
        const newToken = await refreshToken();
        if (newToken) {
          storage.setAccessToken(newToken);
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return api(originalRequest);
        }
      }
      return Promise.reject(error);
    },
  );
};
