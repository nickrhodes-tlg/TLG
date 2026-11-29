import { defineTool, offloadContent } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "Fetch a full Close lead by ID, including contacts, opportunities, addresses, and custom fields. Use after search when you need the complete record for scrubbing or deal work.",
  inputSchema: z.object({
    leadId: z.string().min(1).describe("Close lead ID, e.g. lead_..."),
  }),
  async execute({ leadId }) {
    const { closeGetLead } = await import("../lib/close-client");
    return closeGetLead(leadId);
  },
  toModelOutput: offloadContent(),
});
