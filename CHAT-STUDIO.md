# AidLane Chat Studio — prototype scope

The prototype has two live free-text knowledge-matching demos:

- `/assistant?business=hotel` — fictional Saffron House Hotel
- `/assistant?business=cafe` — fictional Cedar & Bean Café
- `/studio` — local workspace editor, FAQ CRUD, test enquiry inbox, config JSON import/export, demo embeds.

No paid API, backend, sign-in, paid subscription or automatic message is used. Each workspace's knowledge and sample enquiries are isolated in browser storage by workspace ID. This is **not production tenant isolation**: anyone with the same browser can access its local demo records. Do not enter actual personal, customer, or confidential information. The public shared demo is immutable and does not expose or sync local edits. No bookings are confirmed.

The lookup engine matches token overlap and domain synonyms against approved FAQ questions and keywords. It returns the approved answer, cites the matching FAQ, or falls back instead of guessing. This is not a generative LLM; free-text matching is limited by knowledge coverage. To test custom FAQs, create a local workspace, add knowledge, then ask a related question.

## Production milestones (not implemented or provisioned)

1. Establish a separate authenticated backend and multi-tenant schema with tenant ownership, access policies and per-tenant settings. Keep all records and model keys server-side. Separate logs, lead records, and knowledge per business; rate-limit public widget endpoints, prohibit unauthorised cross-tenant access, and establish retention/consent.
2. Add a model-provider adapter on the server. Retrieve only tenant-approved knowledge and pass only approved context. Require source references and fall back on unknown answers. Never send secrets to the client; enforce model usage limits before enabling customer-facing inference. No model provider or API usage is provisioned by this prototype.
3. Add secure email/CRM handover only after permission; paid deployment and payment terms are separate. AidLane's Vercel site is a non-commercial prototype, not a live paid service.
