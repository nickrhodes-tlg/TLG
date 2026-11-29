import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";

export default defineTool({
  description:
    "Create a note on a Close lead. Use for scrub briefs, call notes, sub notes, and lender summaries. Requires Nick's approval before posting.",
  inputSchema: z.object({
    leadId: z.string().min(1),
    note: z.string().min(1).describe("Plain-text note body"),
    pinned: z.boolean().optional().describe("Pin to top of activity feed"),
  }),
  approval: {
    request: always(),
    prompt: ({ input }) =>
      `Post this Close note on ${input.leadId}?\n\n${input.note.slice(0, 500)}`,
  },
  async execute({ leadId, note, pinned }) {
    const { closeCreateNote } = await import("../lib/close-client");
    return closeCreateNote({
      lead_id: leadId,
      note,
      pinned,
    });
  },
});
