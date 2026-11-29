import { optionalEnv } from "./env";
import { getGoogleAccessToken } from "./google-auth";

const GMAIL_BASE = "https://gmail.googleapis.com/gmail/v1/users/me";

async function gmailRequest<T>(
  method: string,
  path: string,
  body?: unknown,
  query?: Record<string, string | number | boolean | undefined>,
): Promise<T> {
  const token = await getGoogleAccessToken();
  const url = new URL(`${GMAIL_BASE}${path}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined) continue;
      url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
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
    throw new Error(`Gmail API ${method} ${path} failed (${response.status}): ${detail}`);
  }

  return parsed as T;
}

function encodeRawEmail(raw: string): string {
  return Buffer.from(raw)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function buildMimeMessage(input: {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  bodyText: string;
  inReplyTo?: string;
  references?: string;
  threadId?: string;
}): string {
  const from = optionalEnv("GMAIL_FROM") ?? optionalEnv("GMAIL_MAILBOX");
  const lines = [
    ...(from ? [`From: ${from}`] : []),
    `To: ${input.to.join(", ")}`,
    ...(input.cc?.length ? [`Cc: ${input.cc.join(", ")}`] : []),
    ...(input.bcc?.length ? [`Bcc: ${input.bcc.join(", ")}`] : []),
    `Subject: ${input.subject}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    ...(input.inReplyTo ? [`In-Reply-To: ${input.inReplyTo}`] : []),
    ...(input.references ? [`References: ${input.references}`] : []),
    "",
    input.bodyText,
  ];
  return lines.join("\r\n");
}

export async function gmailListLabels() {
  return gmailRequest<{ labels?: Array<{ id: string; name: string }> }>(
    "GET",
    "/labels",
  );
}

export async function gmailSearchMessages(input: {
  query: string;
  maxResults?: number;
}) {
  return gmailRequest<{
    messages?: Array<{ id: string; threadId: string }>;
    resultSizeEstimate?: number;
    nextPageToken?: string;
  }>("GET", "/messages", undefined, {
    q: input.query,
    maxResults: input.maxResults ?? 10,
  });
}

export async function gmailGetMessage(messageId: string, format = "full") {
  return gmailRequest<Record<string, unknown>>("GET", `/messages/${messageId}`, undefined, {
    format,
  });
}

export async function gmailGetThread(threadId: string, format = "full") {
  return gmailRequest<Record<string, unknown>>("GET", `/threads/${threadId}`, undefined, {
    format,
  });
}

export async function gmailCreateDraft(input: {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  bodyText: string;
  threadId?: string;
  inReplyTo?: string;
  references?: string;
}) {
  const raw = encodeRawEmail(buildMimeMessage(input));
  return gmailRequest("POST", "/drafts", {
    message: {
      raw,
      ...(input.threadId ? { threadId: input.threadId } : {}),
    },
  });
}

export async function gmailListDrafts(maxResults = 20) {
  return gmailRequest("GET", "/drafts", undefined, { maxResults });
}

/** Extract readable headers + body snippet from a Gmail message payload. */
export function summarizeGmailMessage(message: Record<string, unknown>) {
  const payload = message.payload as
    | {
        headers?: Array<{ name: string; value: string }>;
        body?: { data?: string };
        parts?: Array<{ mimeType?: string; body?: { data?: string }; parts?: unknown[] }>;
      }
    | undefined;

  const headers = Object.fromEntries(
    (payload?.headers ?? []).map((h) => [h.name.toLowerCase(), h.value]),
  );

  const decode = (data?: string) => {
    if (!data) return "";
    return Buffer.from(data.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString(
      "utf8",
    );
  };

  let bodyText = decode(payload?.body?.data);
  if (!bodyText && payload?.parts) {
    const plain = payload.parts.find((p) => p.mimeType === "text/plain");
    bodyText = decode(plain?.body?.data);
  }

  return {
    id: message.id,
    threadId: message.threadId,
    snippet: message.snippet,
    labelIds: message.labelIds,
    internalDate: message.internalDate,
    from: headers.from,
    to: headers.to,
    cc: headers.cc,
    subject: headers.subject,
    date: headers.date,
    messageIdHeader: headers["message-id"],
    bodyText: bodyText.slice(0, 12_000),
  };
}
