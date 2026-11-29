import { requireEnv } from "./env";

const CLOSE_BASE = "https://api.close.com/api/v1";

type Json = Record<string, unknown> | unknown[] | string | number | boolean | null;

function closeAuthHeader(): string {
  const apiKey = requireEnv("CLOSE_API_KEY");
  return `Basic ${Buffer.from(`${apiKey}:`).toString("base64")}`;
}

export async function closeRequest<T = Json>(
  method: string,
  path: string,
  body?: unknown,
  query?: Record<string, string | number | boolean | undefined>,
): Promise<T> {
  const url = new URL(path.startsWith("http") ? path : `${CLOSE_BASE}${path}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined) continue;
      url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(url, {
    method,
    headers: {
      Authorization: closeAuthHeader(),
      Accept: "application/json",
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      "X-TZ-Name": "America/New_York",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
  }

  if (!response.ok) {
    const detail =
      typeof parsed === "object" && parsed !== null
        ? JSON.stringify(parsed)
        : String(parsed);
    throw new Error(`Close API ${method} ${path} failed (${response.status}): ${detail}`);
  }

  return parsed as T;
}

export async function closeSearch(body: Record<string, unknown>) {
  return closeRequest("POST", "/data/search/", body);
}

export async function closeGetLead(leadId: string) {
  return closeRequest("GET", `/lead/${leadId}/`);
}

export async function closeUpdateLead(leadId: string, patch: Record<string, unknown>) {
  return closeRequest("PUT", `/lead/${leadId}/`, patch);
}

export async function closeCreateNote(input: {
  lead_id: string;
  note: string;
  pinned?: boolean;
}) {
  return closeRequest("POST", "/activity/note/", input);
}

export async function closeCreateTask(input: {
  lead_id: string;
  text: string;
  assigned_to?: string;
  date?: string;
  is_complete?: boolean;
}) {
  return closeRequest("POST", "/task/", {
    _type: "lead",
    ...input,
  });
}

export async function closeUpdateTask(
  taskId: string,
  patch: Record<string, unknown>,
) {
  return closeRequest("PUT", `/task/${taskId}/`, patch);
}

export async function closeGetMe() {
  return closeRequest("GET", "/me/");
}

export async function closeListTasks(query: Record<string, string | boolean | undefined>) {
  return closeRequest("GET", "/task/", undefined, query);
}

export async function closeCreateOpportunity(input: Record<string, unknown>) {
  return closeRequest("POST", "/opportunity/", input);
}

export async function closeUpdateOpportunity(
  opportunityId: string,
  patch: Record<string, unknown>,
) {
  return closeRequest("PUT", `/opportunity/${opportunityId}/`, patch);
}

export async function closeUpdateContact(
  contactId: string,
  patch: Record<string, unknown>,
) {
  return closeRequest("PUT", `/contact/${contactId}/`, patch);
}
