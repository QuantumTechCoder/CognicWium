/**
 * Shared API contracts matching the FastAPI `/api/v1/` responses and error envelopes.
 */

export interface ApiErrorDetail {
  field?: string;
  message: string;
  type?: string;
}

export interface ApiErrorBody {
  code: string;
  message: string;
  request_id: string;
  details?: ApiErrorDetail[] | Record<string, unknown> | null;
}

export interface ApiErrorEnvelope {
  error: ApiErrorBody;
}

export interface HealthStatusResponse {
  status: "ok" | "degraded";
  service: string;
  version: string;
  environment: string;
  timestamp: string;
}

export interface ReadinessCheckItem {
  status: "ok" | "error";
  latency_ms?: number | null;
  detail?: string | null;
}

export interface ReadinessResponse {
  status: "ready" | "not_ready";
  service: string;
  version: string;
  checks: {
    database: ReadinessCheckItem;
  };
  timestamp: string;
}

export interface PlatformOverviewResponse {
  name: string;
  api_version: string;
  status: string;
  core_entities: string[];
}
