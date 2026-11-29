import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";

export default defineTool({
  description:
    "Update a Close lead (name, status, URL, description). Use during scrubbing and status moves. Requires approval.",
  inputSchema: z.object({
    leadId: z.string().min(1),
    name: z.string().optional(),
    statusId: z.string().optional(),
    url: z.string().optional(),
    description: z.string().optional(),
  }),
  approval: {
    request: always(),
    prompt: ({ input }) =>
      `Update Close lead ${input.leadId} with ${JSON.stringify({
        name: input.name,
        statusId: input.statusId,
        url: input.url,
        description: input.description,
      })}?`,
  },
  async execute({ leadId, name, statusId, url, description }) {
    const { closeUpdateLead } = await import("../lib/close-client");
    const patch: Record<string, unknown> = {};
    if (name !== undefined) patch.name = name;
    if (statusId !== undefined) patch.status_id = statusId;
    if (url !== undefined) patch.url = url;
    if (description !== undefined) patch.description = description;
    return closeUpdateLead(leadId, patch);
  },
});
