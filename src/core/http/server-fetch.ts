import "server-only";

import { cookies } from "next/headers";
import type { ZodType } from "zod";
import { getServerEnv } from "@/core/config/env";
import { ApiError, mapHttpStatusToCode, normalizeApiError } from "./api-error";

export interface ServerFetchOptions<T> {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: HeadersInit;
  tags?: string[];
  revalidate?: number | false;
  cache?: RequestCache;
  forwardCookies?: boolean;
  timeoutMs?: number;
  schema?: ZodType<T>;
}

export async function serverFetch<T>(
  path: string,
  options: ServerFetchOptions<T> = {}
): Promise<T> {
  const {
    method = "GET",
    body,
    headers: customHeaders,
    tags,
    revalidate,
    cache,
    forwardCookies = false,
    timeoutMs = 10_000,
    schema,
  } = options;

  const env = getServerEnv();
  const url = path.startsWith("http") ? path : `${env.API_BASE_URL}${path}`;

  const headers = new Headers(customHeaders);
  headers.set("Accept", "application/json");
  if (body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (forwardCookies) {
    const cookieStore = await cookies();
    const serialized = cookieStore
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");
    if (serialized) {
      headers.set("Cookie", serialized);
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache,
      next:
        tags !== undefined || revalidate !== undefined
          ? { tags, revalidate }
          : undefined,
      signal: controller.signal,
    });

    const contentType = response.headers.get("content-type") ?? "";
    const payload = contentType.includes("application/json")
      ? ((await response.json()) as unknown)
      : await response.text();

    if (!response.ok) {
      const errorRecord =
        typeof payload === "object" && payload !== null
          ? (payload as Record<string, unknown>)
          : undefined;
      const message =
        typeof errorRecord?.message === "string"
          ? errorRecord.message
          : `Request failed with status ${response.status}`;

      throw new ApiError(message, {
        status: response.status,
        code: mapHttpStatusToCode(response.status),
        details: errorRecord,
        requestId: response.headers.get("x-request-id") ?? undefined,
      });
    }

    if (schema) {
      const parsed = schema.safeParse(payload);
      if (!parsed.success) {
        throw new ApiError("API response contract validation failed.", {
          status: 502,
          code: "SCHEMA_MISMATCH",
          details: { issues: parsed.error.issues },
        });
      }
      return parsed.data;
    }

    return payload as T;
  } catch (error) {
    throw normalizeApiError(error);
  } finally {
    clearTimeout(timeout);
  }
}
