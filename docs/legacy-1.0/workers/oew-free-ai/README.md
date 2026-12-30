# oew-free-ai

Free diagnosis endpoint for the homepage bottleneck flow. Keyword routing runs
in the browser first (`learning-map.js`); this Worker is called only when no
prewritten tree matches and the teacher has no BYOK key configured.

- Endpoint: `POST https://oew-free-ai.alvinthisis.workers.dev/diagnose`
  with JSON `{ "bottleneck": "..." }` (max 500 chars).
- Origin gate: only `https://open-educator-web.pages.dev` (CORS + server check).
- Rate limit: Workers rate-limiting binding, 10 requests/minute/IP, plus an
  in-isolate fallback counter. Input is never stored or logged.
- Identifier-like text (email, API key patterns) is rejected before any AI call.
- Model chain (Workers AI binding `AI`): Mistral Small 3.1 24B → Gemma 4 26B
  → Llama 3.3 70B fp8-fast. Responses are schema-validated; incomplete or
  too-thin diagnoses fall through to the next model, then HTTP 502 so the
  site can show its labeled generic fallback.

Deploy: upload `worker.js` as module `worker.js` with bindings
`{type:"ai",name:"AI"}` and
`{type:"ratelimit",name:"RATE_LIMITER",namespace_id:"1001",simple:{limit:10,period:60}}`,
compatibility date 2025-06-01, workers.dev subdomain enabled.
