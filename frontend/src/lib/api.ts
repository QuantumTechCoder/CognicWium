import type {
  ApiErrorEnvelope,
  HealthStatusResponse,
  PlatformOverviewResponse,
  ReadinessResponse,
} from "@cognicwium/shared-types";
import { env } from "./env";

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;
  readonly requestId?: string;

  constructor(message: string, status: number, code = "api_error", requestId?: string) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.requestId = requestId;
  }
}

async function requestV1<T>(path: string, init?: RequestInit): Promise<T> {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${env.apiUrl}/api/v1${normalizedPath}`;

  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    let errorBody: ApiErrorEnvelope["error"] | undefined;
    try {
      const parsed = (await response.json()) as Partial<ApiErrorEnvelope>;
      errorBody = parsed.error;
    } catch {
      // Fall back to HTTP status text when body is not JSON.
    }

    throw new ApiClientError(
      errorBody?.message ?? `Request failed with status ${response.status}`,
      response.status,
      errorBody?.code ?? `http_${response.status}`,
      errorBody?.request_id,
    );
  }

  return (await response.json()) as T;
}

export const apiClient = {
  getHealth: () => requestV1<HealthStatusResponse>("/health"),
  getReadiness: () => requestV1<ReadinessResponse>("/health/ready"),
  getOverview: () => requestV1<PlatformOverviewResponse>("/overview"),
};
