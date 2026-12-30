# oaw-privacy-guard

Zero-dependency ES module that blocks emails, Bearer tokens, `sk-` API keys, and sensitive fields locally before any Open Agentic Web cross-origin fetch.

```js
import { guardPeerPayload, checkPeerPayload } from "./index.js";

const result = checkPeerPayload({ destination: "https://open-stack.pages.dev", summary: { challenge: "student@school.edu" } });
// -> { ok: false, blocked: true, reason: "Identifier-like text is not allowed in a peer payload: input.summary.challenge" }
guardPeerPayload({ destination: "https://open-stack.pages.dev", summary: { challenge: "De-identified group observation" } });
```
