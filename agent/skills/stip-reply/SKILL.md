---
description: Draft reply-all Gmail responses to lender stip requests with the right deal context for Nick's review.
---

# Lender stip reply

Use when a lender asks for statements, ID, voided check, MTD, payoff letters, or other stips.

## Steps

1. Find the email with `gmail_search` / `gmail_read_thread`.
2. Identify the merchant and pull the Close lead with `close_search_leads` / `close_get_lead`.
3. Confirm which document is requested. Prefer naming like `Bank - 10.26`, `MTD x1234 - 11.26 MTD`, `App`, `Tax Return - 2024`.
4. Draft a short reply-all body — usually `Attached.` or one clear sentence. Do **not** send; use `gmail_create_draft` in the same thread when possible.
5. Tell Nick which file should be attached from Drive (`TLG Deals > deal name`) because this agent does not attach Drive files yet unless a Drive tool is added later.

## Rules

- Anything with offer numbers/terms stays a draft for Nick.
- One draft per lender request.
- Do not attach related-entity statements as the merchant's without labeling.
