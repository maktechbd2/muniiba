export type ApiErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "PAYMENT_FAILED"
  | "OUT_OF_STOCK"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "SCHEMA_MISMATCH"
  | "SERVER_ERROR"
  | "UNKNOWN_ERROR";

export interface ApiErrorOptions {
  status: number;
  code?: ApiErrorCode;
  details?: Record<string, unknown>;
  requestId?: string;
  cause?: unknown;
}

export function mapHttpStatusToCode(status: number): ApiErrorCode {
  switch (status) {
    case 400:
      return "BAD_REQUEST";
    case 401:
      return "UNAUTHORIZED";
    case 403:
      return "FORBIDDEN";
    case 404:
      return "NOT_FOUND";
    case 409:
      return "CONFLICT";
    case 422:
      return "VALIDATION_ERROR";
    case 429:
      return "RATE_LIMITED";
    default:
      return status >= 500 ? "SERVER_ERROR" : "UNKNOWN_ERROR";
  }
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: ApiErrorCode;
  public readonly details?: Record<string, unknown>;
  public readonly requestId?: string;

  constructor(message: string, options: ApiErrorOptions) {
    super(message, { cause: options.cause });
    this.name = "ApiError";
    this.status = options.status;
    this.code = options.code ?? mapHttpStatusToCode(options.status);
    this.details = options.details;
    this.requestId = options.requestId;
  }

  get isAuthError(): boolean {
    return this.status === 401 || this.code === "UNAUTHORIZED";
  }

  get isRetryable(): boolean {
    return (
      this.code === "NETWORK_ERROR" ||
      this.code === "TIMEOUT" ||
      this.status >= 500
    );
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function normalizeApiError(error: unknown): ApiError {
  if (isApiError(error)) {
    return error;
  }

  if (error instanceof Error) {
    if (error.name === "AbortError" || error.name === "TimeoutError") {
      return new ApiError("Request timed out.", {
        status: 408,
        code: "TIMEOUT",
        cause: error,
      });
    }
    return new ApiError(error.message || "Unexpected error occurred.", {
      status: 500,
      code: "UNKNOWN_ERROR",
      cause: error,
    });
  }

  return new ApiError("An unknown error occurred.", {
    status: 500,
    code: "UNKNOWN_ERROR",
    cause: error,
  });
}
