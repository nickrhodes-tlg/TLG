---
description: Apply FIRETRACK deal-chain gates from the Grok bot system — MCA start, role checks, connection email/SMS, mid-file holds, Nick approvals.
---

# FIRETRACK

Use when Nick mentions FIRETRACK, MCA start, connection email/SMS, Jotform after MCA, full package, or whether automation may proceed on a lead.

## Role checks

Confirm on the Close lead (custom user fields):

1. Lead Owner
2. Junior
3. Broker/Manager

| Action | Need Nick on |
| --- | --- |
| Start cleanup / Jotform prep after MCA | ≥1 role |
| Connection email + SMS + continue past start | All 3 roles |
| Any FIRETRACK step on another rep's lead | Never |

## Sequence

1. **Before FIRETRACK:** scrub, bank review, docs — not started by MCA detector.
2. **Nick flips status → MCA.**
3. **START:** notify path historically went to LFG + Bot Admin; email/SMS wait.
4. Finish scrub/cleanup; set primary contact/phone/email custom fields; Create Jotform Link = Yes; fill/submit Jotform (no bank attachments).
5. Opp auto-creates in Signed App - missing banks → move to Full Package when ready. If Nick wants hand-picked lenders first, post a "Don't sub just yet" hold before Full Package (FlowData may auto-sub).
6. **Email/SMS ready** only when Nick is on all three roles and the deal is **not** mid-file / already approved.
7. Simple connection email (greeting + items needed). Then standing SMS confirming the email, with consent checks.
8. Later with Nick's go: Sub note, lender sub, stips.

## Mid-file hold

If the deal was already submitted or has approvals, **do not** send generic connection email/SMS. Ask Nick (Diamond Ridge pattern).

## This agent's posture

- Prefer drafts + approval tools over live sends.
- Do not claim the 5-minute MCA detector or 15-minute #tag router ran unless you verified those Grok routines.
- Point Nick at existing Grok bots for live detectors until those schedules are ported to eve.
