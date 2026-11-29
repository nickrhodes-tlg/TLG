import { defineTool, offloadContent } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "Search Close opportunities (deals) by free text or pipeline status. Use for pipeline briefs and deal-stage work.",
  inputSchema: z.object({
    query: z.string().optional().describe("Optional free-text match on opportunity note/name fields via lead name"),
    statusIds: z.array(z.string()).optional().describe("Opportunity status IDs to include"),
    limit: z.number().int().min(1).max(50).optional(),
  }),
  async execute({ query, statusIds, limit }) {
    const { closeSearch } = await import("../lib/close-client");
    const queries: Record<string, unknown>[] = [
      { type: "object_type", object_type: "opportunity" },
    ];

    if (statusIds?.length) {
      queries.push({
        type: "field_condition",
        field: {
          type: "regular_field",
          object_type: "opportunity",
          field_name: "status_id",
        },
        condition: { type: "term", values: statusIds },
      });
    }

    if (query?.trim()) {
      queries.push({
        type: "has_related",
        this_object_type: "opportunity",
        related_object_type: "lead",
        related_query: {
          type: "field_condition",
          field: {
            type: "regular_field",
            object_type: "lead",
            field_name: "display_name",
          },
          condition: { type: "text", value: query, mode: "phrase_prefix" },
        },
      });
    }

    return closeSearch({
      query: { type: "and", queries },
      _limit: limit ?? 15,
      _fields: {
        opportunity: [
          "id",
          "lead_id",
          "lead_name",
          "status_id",
          "status_label",
          "pipeline_id",
          "pipeline_name",
          "value",
          "value_period",
          "confidence",
          "date_won",
          "date_updated",
          "user_name",
          "contact_name",
          "note",
        ],
      },
    });
  },
  toModelOutput: offloadContent(),
});
