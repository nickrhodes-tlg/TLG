import { defineTool } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "Search Nick's Gmail with a Gmail query string (from:, subject:, newer_than:, label:, etc.). Returns message IDs and threads for triage, lender stips, and merchant email.",
  inputSchema: z.object({
    query: z
      .string()
      .min(1)
      .describe("Gmail search query, e.g. newer_than:2d subject:stip"),
    maxResults: z.number().int().min(1).max(50).optional(),
  }),
  async execute({ query, maxResults }) {
    const { gmailSearchMessages } = await import("../lib/gmail-client");
    return gmailSearchMessages({ query, maxResults });
  },
});
