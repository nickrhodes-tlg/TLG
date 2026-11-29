import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";

export default defineTool({
  description:
    "Update a Close opportunity status, value, note, or confidence. Use for pipeline moves. Requires approval.",
  inputSchema: z.object({
    opportunityId: z.string().min(1),
    statusId: z.string().optional(),
    value: z.number().optional().describe("Opportunity value in dollars"),
    confidence: z.number().int().min(0).max(100).optional(),
    note: z.string().optional(),
  }),
  approval: {
    request: always(),
    prompt: ({ input }) =>
      `Update Close opportunity ${input.opportunityId} (${JSON.stringify({
        statusId: input.statusId,
        value: input.value,
        confidence: input.confidence,
        note: input.note?.slice(0, 120),
      })})?`,
  },
  async execute({ opportunityId, statusId, value, confidence, note }) {
    const { closeUpdateOpportunity } = await import("../lib/close-client");
    const patch: Record<string, unknown> = {};
    if (statusId !== undefined) patch.status_id = statusId;
    if (value !== undefined) patch.value = value;
    if (confidence !== undefined) patch.confidence = confidence;
    if (note !== undefined) patch.note = note;
    return closeUpdateOpportunity(opportunityId, patch);
  },
});
