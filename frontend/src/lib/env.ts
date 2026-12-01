const rawApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:8000";

export const env = {
  apiUrl: rawApiUrl.replace(/\/+$/, ""),
  appName: process.env.NEXT_PUBLIC_APP_NAME?.trim() || "CognicWium",
} as const;
