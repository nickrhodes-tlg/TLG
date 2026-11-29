---
description: Scrub a newly assigned TLG lead in Close before first contact — clean names, verify contacts, research, brief the rep.
---

# Lead scrub

Use when Nick asks to scrub, research, clean, or prep a lead before dialing.

## Goal

Put a scrub step between assignment and first contact so Nick sells instead of researching.

## Steps

1. `close_search_leads` / `close_get_lead` — pull the full record.
2. Clean names: title case people; keep LLC/Inc casing on entities; flag duplicate contacts.
3. Check website, Google listing, Facebook, Yelp, BBB, LinkedIn when a browser or public web tools are available. Tag each finding with source + confidence.
4. Note missing owner cell/email and any lien/MCA risk clues you can see from existing Close notes/files.
5. Draft a **one-card brief** for Nick (do not post yet):
   - Verified owner contact
   - Business summary
   - Funding angle / risk flags
   - Suggested first-call opener
6. Ask Nick before writing with `close_update_lead`, `close_update_contact`, or `close_create_note`.

## Rules

- Never dial or text from this agent.
- Never invent phone numbers or emails.
- Prefer drafts and approval-gated writes.
- If public research is incomplete, say what still needs a human check.
