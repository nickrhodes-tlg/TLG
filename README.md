# TLG Universal Agent

Nick Rhodes' durable workflow agent for **The Lanam Group** — Close CRM, Gmail, pipeline ops, lead scrubbing, lender stip drafts, and daily briefs.

Built with [eve](https://eve.dev) (Vercel’s filesystem-first agent framework).

## What it does

| Capability | How |
| --- | --- |
| Daily / midday briefs | Schedules + `daily-brief` skill |
| Lead scrub before dial | `lead-scrub` skill + Close tools |
| Pipeline hygiene | Close opportunity search/update |
| Inbox / lender triage | Gmail search + `email-triage` / `stip-reply` |
| Sub notes | `sub-notes` skill → Close note (approval) |
| Web chat | `apps/web` Next.js channel |

Writes that touch CRM or email require **human approval**. Email is drafted, not sent.

## Quick start

```bash
# Node 24+ (engines pin 26.x for Vercel)
npm install
cp .env.example .env.local   # fill Close + Google secrets

npm run typecheck
npm exec -- eve dev --no-ui  # agent HTTP API
# optional UI:
npm run dev:web
```

Interactive REPL:

```bash
npm exec -- eve dev
```

## Secrets

| Name | Purpose |
| --- | --- |
| `CLOSE_API_KEY` | Close REST API |
| `GOOGLE_CLIENT_ID` | Google OAuth client |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret |
| `GOOGLE_REFRESH_TOKEN` | Refresh token with Gmail scopes |
| `GMAIL_FROM` / `GMAIL_MAILBOX` | Optional From identity |

`GMAIL_*` client/secret/refresh aliases are accepted if `GOOGLE_*` is unset.

Required Gmail OAuth scopes (minimum):

- `https://www.googleapis.com/auth/gmail.readonly`
- `https://www.googleapis.com/auth/gmail.compose`

## Project layout

```text
agent/
  instructions.md          # always-on identity + rules
  agent.ts                 # model / reasoning
  tools/                   # Close + Gmail typed tools
  skills/                  # daily-brief, lead-scrub, stip-reply, …
  schedules/               # weekday 8am brief, noon pipeline
  lib/                     # API clients
  channels/eve.ts          # HTTP + auth
apps/web/                  # Web Chat UI
```

## Deploy

```bash
npm exec -- eve link --non-interactive --project tlg-agent
npm exec -- eve deploy --non-interactive --yes
```

Add the secrets above on the Vercel project (or via Cursor app secrets) before production use.

## Safety

- Outbound email → Gmail **draft** only
- Close create/update → approval gated
- No invented contact info or offer terms
- Respect DNC / SMS opt-out flags in Close
