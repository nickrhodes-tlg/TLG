import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";

export default defineTool({
  description:
    "Create a Gmail draft for Nick to review. Prefer drafts over sending. Use for lender stip replies (reply-all style), merchant connection emails, and offer summaries. Requires approval.",
  inputSchema: z.object({
    to: z.array(z.string().email()).min(1),
    cc: z.array(z.string().email()).optional(),
    bcc: z.array(z.string().email()).optional(),
    subject: z.string().min(1),
    bodyText: z.string().min(1),
    threadId: z.string().optional().describe("Keep draft in an existing thread"),
    inReplyTo: z.string().optional().describe("Message-ID header being replied to"),
    references: z.string().optional(),
  }),
  approval: {
    request: always(),
    prompt: ({ input }) =>
      `Create Gmail draft to ${input.to.join(", ")} — ${input.subject}?\n\n${input.bodyText.slice(0, 400)}`,
  },
  async execute(input) {
    const { gmailCreateDraft } = await import("../lib/gmail-client");
    return gmailCreateDraft(input);
  },
});
