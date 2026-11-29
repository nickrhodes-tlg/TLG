---
description: Build Nick's morning or anytime workflow brief across Close tasks, pipeline deals, and Gmail.
---

# Daily brief

Use when Nick asks for a morning brief, daily plan, what needs attention, or "what's on my plate."

## Steps

1. Call `close_whoami` once if you need Nick's Close user id.
2. Call `close_list_tasks` for incomplete inbox tasks.
3. Call `close_search_opportunities` for active Deal in Process statuses Nick cares about today (Signed App missing banks/info, Full Package, Submitted Need Information, Set to Pitch, Pitched Follow-Up, Contracts, Stips/Final Review).
4. Call `gmail_search` with `newer_than:1d` (or the window Nick asks for) and skim lender/merchant threads that need a reply.
5. Call `gmail_list_drafts` and note anything waiting for Nick's send.

## Output format

Keep it tight:

1. **Do now** — overdue tasks, hot deals, urgent lender email
2. **Call / follow up** — ranked short list
3. **Drafts waiting** — Gmail drafts to review
4. **Watch** — deals stalled or waiting on docs

Do not invent leads or emails. If a tool fails for missing secrets, say which secret is needed.
