---
description: Triage Nick's Gmail into merchant, lender, internal, and noise — draft only when a reply is needed.
---

# Email triage

Use when Nick asks to clear inbox, triage email, or check lender replies.

## Steps

1. `gmail_search` for the window (`newer_than:1d` default).
2. Classify each important thread: merchant, lender, internal, noise.
3. For lender stips → load `stip-reply`.
4. For merchant doc chase → propose a short draft and/or Close task.
5. For offer/terms email → draft only; never send without Nick.

## Output

Return a short table-like list: thread, why it matters, recommended action (draft / task / ignore).
