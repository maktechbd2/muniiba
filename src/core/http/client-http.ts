import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import type { ZodType } from "zod";
import { publicEnv } from "@/core/config/env";
import { ApiError, mapHttpStatusToCode } from "./api-error";
import { API_PATHS } from "./paths";

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

type UnauthorizedHandler = () => void;

let onUnauthorized: UnauthorizedHandler | null = null;
let refreshPromise: Promise<boolean> | null = null;

export function registerUnauthorizedHandler(handler: UnauthorizedHandler): void {
  onUnauthorized = handler;
}

export const clientHttp = axios.create({
  baseURL: publicEnv.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  timeout: 15_000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

async function refreshSession(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(
        `${publicEnv.NEXT_PUBLIC_API_URL}${API_PATHS.auth.refresh}`,
        {},
        { withCredentials: true }
      )
      .then(() => true)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

clientHttp.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string; details?: Record<string, unknown> }>) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const status = error.response?.status ?? 0;

    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes(API_PATHS.auth.refresh)
    ) {
      originalRequest._retry = true;
      const refreshed = await refreshSession();
      if (refreshed) {
        return clientHttp(originalRequest);
      }
      onUnauthorized?.();
    }

    if (!error.response) {
      return Promise.reject(
        new ApiError(error.message || "Network error occurred.", {
          status: 0,
          code: error.code === "ECONNABORTED" ? "TIMEOUT" : "NETWORK_ERROR",
          cause: error,
        })
      );
    }

    const message =
      error.response.data?.message ||
      error.message ||
      `Request failed with status ${status}`;

    return Promise.reject(
      new ApiError(message, {
        status,
        code: mapHttpStatusToCode(status),
        details: error.response.data?.details,
        cause: error,
      })
    );
  }
);

export async function requestWithSchema<T>(
  config: AxiosRequestConfig,
  schema: ZodType<T>
): Promise<T> {
  const response = await clientHttp.request<unknown>(config);
  const parsed = schema.safeParse(response.data);
  if (!parsed.success) {
    throw new ApiError("Client API response contract validation failed.", {
      status: 502,
      code: "SCHEMA_MISMATCH",
      details: { issues: parsed.error.issues },
    });
  }
  return parsed.data;
}
