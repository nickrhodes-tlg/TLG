import { defineTool } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "Return the Close user and organization for the configured API key. Use to confirm identity and resolve Nick's user ID for assignments.",
  inputSchema: z.object({}),
  async execute() {
    const { closeGetMe } = await import("../lib/close-client");
    return closeGetMe();
  },
});
