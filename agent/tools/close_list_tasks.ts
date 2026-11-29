import { defineTool, offloadContent } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "List Close tasks, optionally filtered to incomplete tasks for the current user or a lead. Use for Nick's daily brief and backlog.",
  inputSchema: z.object({
    leadId: z.string().optional(),
    isComplete: z.boolean().optional().describe("Filter by completion; default incomplete only"),
    view: z
      .enum(["inbox", "future"])
      .optional()
      .describe("Close task view: inbox (due/overdue) or future"),
  }),
  async execute({ leadId, isComplete, view }) {
    const { closeListTasks } = await import("../lib/close-client");
    return closeListTasks({
      lead_id: leadId,
      is_complete: isComplete ?? false,
      _order_by: "date",
      ...(view ? { view } : {}),
    });
  },
  toModelOutput: offloadContent(),
});
