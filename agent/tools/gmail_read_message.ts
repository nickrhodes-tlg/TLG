import { defineTool } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "Read a Gmail message by ID and return headers plus plain-text body (truncated). Use after gmail_search.",
  inputSchema: z.object({
    messageId: z.string().min(1),
  }),
  async execute({ messageId }) {
    const { gmailGetMessage, summarizeGmailMessage } = await import(
      "../lib/gmail-client"
    );
    const message = await gmailGetMessage(messageId, "full");
    return summarizeGmailMessage(message);
  },
});
