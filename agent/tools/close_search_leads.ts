import { defineTool, offloadContent } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "Search Close CRM leads by free-text query (business name, phone, email, URL). Use for looking up merchants before scrubbing, calling, or drafting email.",
  inputSchema: z.object({
    query: z.string().min(1).describe("Close search text, e.g. business name or phone"),
    limit: z.number().int().min(1).max(50).optional().describe("Max results (default 10)"),
  }),
  async execute({ query, limit }) {
    const { closeSearch } = await import("../lib/close-client");
    return closeSearch({
      query: {
        type: "and",
        queries: [
          { type: "object_type", object_type: "lead" },
          {
            type: "or",
            queries: [
              {
                type: "field_condition",
                field: {
                  type: "regular_field",
                  object_type: "lead",
                  field_name: "name",
                },
                condition: { type: "text", value: query, mode: "phrase_prefix" },
              },
              {
                type: "field_condition",
                field: {
                  type: "regular_field",
                  object_type: "lead",
                  field_name: "display_name",
                },
                condition: { type: "text", value: query, mode: "phrase_prefix" },
              },
            ],
          },
        ],
      },
      _limit: limit ?? 10,
      _fields: {
        lead: [
          "id",
          "display_name",
          "name",
          "status_id",
          "status_label",
          "url",
          "description",
          "date_created",
          "date_updated",
          "contacts",
          "opportunities",
        ],
      },
    });
  },
  toModelOutput: offloadContent(),
});
