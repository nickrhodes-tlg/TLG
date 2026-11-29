import { optionalEnv, requireEnv } from "./env";

type TokenCache = {
  accessToken: string;
  expiresAtMs: number;
};

let cache: TokenCache | null = null;

/**
 * Refresh a Google OAuth access token from env credentials.
 * Expects GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN
 * (GMAIL_* aliases also accepted).
 */
export async function getGoogleAccessToken(): Promise<string> {
  if (cache && cache.expiresAtMs > Date.now() + 60_000) {
    return cache.accessToken;
  }

  const clientId =
    optionalEnv("GOOGLE_CLIENT_ID") ?? requireEnv("GMAIL_CLIENT_ID");
  const clientSecret =
    optionalEnv("GOOGLE_CLIENT_SECRET") ?? requireEnv("GMAIL_CLIENT_SECRET");
  const refreshToken =
    optionalEnv("GOOGLE_REFRESH_TOKEN") ?? requireEnv("GMAIL_REFRESH_TOKEN");

  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
    grant_type: "refresh_token",
  });

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const json = (await response.json()) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
    error_description?: string;
  };

  if (!response.ok || !json.access_token) {
    throw new Error(
      `Google token refresh failed: ${json.error ?? response.status} ${json.error_description ?? ""}`.trim(),
    );
  }

  cache = {
    accessToken: json.access_token,
    expiresAtMs: Date.now() + (json.expires_in ?? 3600) * 1000,
  };

  return cache.accessToken;
}
