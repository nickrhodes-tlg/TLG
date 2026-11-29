import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";

export default defineTool({
  description:
    "Update a Close contact (name, title). Use during name cleanup and scrubbing. Requires approval.",
  inputSchema: z.object({
    contactId: z.string().min(1),
    name: z.string().optional(),
    title: z.string().optional(),
  }),
  approval: {
    request: always(),
    prompt: ({ input }) =>
      `Update Close contact ${input.contactId} (${input.name ?? "name unchanged"}, ${input.title ?? "title unchanged"})?`,
  },
  async execute({ contactId, name, title }) {
    const { closeUpdateContact } = await import("../lib/close-client");
    const patch: Record<string, unknown> = {};
    if (name !== undefined) patch.name = name;
    if (title !== undefined) patch.title = title;
    return closeUpdateContact(contactId, patch);
  },
});
