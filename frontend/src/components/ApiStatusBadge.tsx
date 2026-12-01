"use client";

import { useEffect, useState } from "react";
import type { PlatformOverviewResponse, ReadinessResponse } from "@cognicwium/shared-types";
import { apiClient } from "@/lib/api";
import { env } from "@/lib/env";

type ConnectionState =
  | { status: "checking" }
  | { status: "connected"; readiness: ReadinessResponse; overview: PlatformOverviewResponse }
  | { status: "offline"; message: string };

export function ApiStatusBadge() {
  const [state, setState] = useState<ConnectionState>({ status: "checking" });

  useEffect(() => {
    let active = true;
    async function probe() {
      try {
        const [readiness, overview] = await Promise.all([
          apiClient.getReadiness(),
          apiClient.getOverview(),
        ]);
        if (active) {
          setState({ status: "connected", readiness, overview });
        }
      } catch (err) {
        if (active) {
          setState({
            status: "offline",
            message: err instanceof Error ? err.message : "Backend unreachable",
          });
        }
      }
    }
    void probe();
    return () => {
      active = false;
    };
  }, []);

  if (state.status === "checking") {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-400">
        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
        <span>Checking API ({env.apiUrl})...</span>
      </div>
    );
  }

  if (state.status === "offline") {
    return (
      <div
        className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-400"
        title={state.message}
      >
        <span className="h-2 w-2 rounded-full bg-zinc-500" />
        <span>API offline ({env.apiUrl})</span>
      </div>
    );
  }

  const dbLatency = state.readiness.checks.database.latency_ms;
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-900/60 bg-emerald-950/40 px-3 py-1 text-xs text-emerald-300">
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
      <span>
        API {state.overview.api_version} · DB {state.readiness.checks.database.status}
        {typeof dbLatency === "number" ? ` (${dbLatency}ms)` : ""}
      </span>
    </div>
  );
}
