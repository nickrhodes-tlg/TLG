import { defineTool, offloadContent } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "Read a full Gmail thread by thread ID. Use for lender reply chains and stip request context.",
  inputSchema: z.object({
    threadId: z.string().min(1),
  }),
  async execute({ threadId }) {
    const { gmailGetThread, summarizeGmailMessage } = await import(
      "../lib/gmail-client"
    );
    const thread = await gmailGetThread(threadId, "full");
    const messages = Array.isArray(thread.messages)
      ? (thread.messages as Array<Record<string, unknown>>).map(summarizeGmailMessage)
      : [];
    return { id: thread.id, historyId: thread.historyId, messages };
  },
  toModelOutput: offloadContent(),
});
