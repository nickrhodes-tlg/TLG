import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";

export default defineTool({
  description:
    "Create a Close task on a lead (follow-ups, doc chase, call backs). Requires approval before creating.",
  inputSchema: z.object({
    leadId: z.string().min(1),
    text: z.string().min(1),
    assignedTo: z.string().optional().describe("Close user ID to assign"),
    date: z.string().optional().describe("ISO datetime when the task is due"),
  }),
  approval: {
    request: always(),
    prompt: ({ input }) => `Create Close task on ${input.leadId}: ${input.text}?`,
  },
  async execute({ leadId, text, assignedTo, date }) {
    const { closeCreateTask } = await import("../lib/close-client");
    return closeCreateTask({
      lead_id: leadId,
      text,
      assigned_to: assignedTo,
      date,
    });
  },
});
