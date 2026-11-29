import { defineTool } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description: "List existing Gmail drafts awaiting Nick's review.",
  inputSchema: z.object({
    maxResults: z.number().int().min(1).max(50).optional(),
  }),
  async execute({ maxResults }) {
    const { gmailListDrafts } = await import("../lib/gmail-client");
    return gmailListDrafts(maxResults ?? 20);
  },
});
