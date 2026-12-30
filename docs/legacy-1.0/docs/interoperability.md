# Open Educator Web interoperability: peer viewpoint and resource discovery

As of 2026-12-13 both existing production origins passed HTTPS discovery, CORS, partner checks and public bridge reads. The new one-time receiver still needs an authorized release and live verification. No teacher record was used in these checks.

## Architecture

| Site | Origin | Network | Front agent | Shared bridge reads |
| --- | --- | --- | --- | --- |
| Main | `https://open-educator-web.pages.dev` | `open_educator_web` | `growth_companion` | `get_competency_framework`, `get_demo_growth_cycle`, `get_curriculum_map`, `get_core_disciplines`, `get_knowledge_graph`, `get_learning_system`, `get_instructional_system`, `get_pilot_module`, `get_micro_modules` |
| Peer | `https://open-educator-peer.pages.dev` (separate Pages project) | `open_educator_peer` | `peer_companion` | `get_peer_contract`, `get_public_catalog`, `search_public_catalog` |

The peer bundle is the `peer/` directory deployed as its own site root. It
contains the official runtime copy, `agent-manifest.json`,
`open_educator_peer.hocon` + generated `open_educator_peer.network.json`,
`links.json`, generated discovery files, `bridge/` (public reads only),
`_headers` with CORS for manifest/network/links/catalog/discovery, and
`public-catalog.json`.

Peer rules are invariant: only a de-identified summary after per-call teacher
consent; exactly one alternative viewpoint and one contextual practice; never
modifies a teacher record or replaces a confirmed diagnosis; teacher may
accept, edit, or ignore.

## Bridge access and evidence (#9)

The [main registry](../bridge/bridge-actions.js) and [peer registry](../peer/bridge/bridge-actions.js) permit every caller origin (`*`) to invoke the nine and three reads above. The public action list is independent of the local [site action registry](../site-actions.js). The main manifest also lists `get_growth_cycle_state`, `set_growth_cycle_draft` and `save_growth_cycle` for local use. Neither bridge registers these. The [transport](../runtime/action-transport.js) checks caller, action and argument schema before dispatch. A public read may expose course content and review metadata. Publication of a record does not grant reuse or recommendation rights.

Issue #9 specifies two main reads. Seven additional curriculum reads are already exposed. Their retention needs creator approval or removal and redeployment before #9 can pass. A read-only bridge does not restrict direct HTTP access to other published files. Use a separate release allowlist.

- `node --test tests/public-bridge-scope.test.mjs tests/peer-interoperability.test.mjs` checks both registries and inserts synthetic private markers in the main page state.
- `python3 checks/public-origins.py --local` serves separate loopback origins with the branch runtimes. Each real bridge frame receives synthetic storage markers. The client calls all twelve reads with default arguments, checks for marker leakage and verifies that both sites reject each private action before argument handling. This tests browser isolation locally. It makes no production privacy, TLS or model claim.
- `python3 checks/public-origins.py` uses fresh browser contexts on the deployed HTTPS origins. It checks discovery, CORS, exact catalogs, all twelve public reads and targeted catalog queries. It sends no private requests or credentials. A successful run describes the deployed versions only.

## AI output boundaries (#4, #7)

| Path | Enforced checks | Limits |
| --- | --- | --- |
| BYOK chat and delegated prose | The runtime handles model messages. [site.js](../site.js) checks the outbound peer request and requires per-call consent. | A reply can contain incorrect claims, identifiers, invented sources or misleading confidence. A JSON-looking message is still free text. The chat transcript does not automatically pass through the diagnosis or peer response validators. |
| Main draft and save actions | [site-actions.js](../site-actions.js) defines argument schemas. [script.js](../script.js) checks supplied diagnosis objects through [validateDiagnosisOutput](../diagnosis-validation.js), including allowed IDs and qualitative confidence. Save requires a separate confirmation in the application flow. | Diagnosis is optional. Validation of a supplied object cannot verify the truth of evidence, correctness of a hypothesis, or anonymity of text. Teacher review remains necessary. |
| One-time example viewpoint | [PeerCallSession.execute](../peer-consent.js) runs `validatePeerResponse` on the returned object before the workspace displays it. The response must contain one alternative viewpoint and a bounded practice object. | The receiver uses rules. This check does not apply to unrestricted BYOK chat or prove teaching quality. |

Never submit identifiable evidence. Local-only actions are private to the bridge, but when used in a BYOK conversation their results may enter provider context. Review summaries manually before consent. Treat prose as a suggestion, and verify evidence, source and suitability before acting.

## Structured resource discovery scenario

Public catalog and bridge reads require no key or private data. Model inference requires a provider key.

1. Fetch `https://open-educator-peer.pages.dev/agent-manifest.json` and
   discover network `open_educator_peer`.
2. Run the network in the visitor's browser (visitor's BYOK key) and call
   `website_search_public_catalog` / `website_get_public_catalog`, or fetch
   `public-catalog.json` directly with CORS.
3. Receive framework (15 domains), module (id/title/layer/domainCodes/
   prerequisites/status), and resource metadata, each with `source`
   (publisher, URL, verification) and `license` (status/name/note) fields.
4. Pending-human-approval resources are marked review-only; agents must not
   recommend them or imply reuse rights.

Catalog snapshot is rebuilt with `node peer/build-catalog.mjs` from
`competency-framework.json`, `resources.json`, `micro-modules.json` (14 original
micro-modules, creator-approved 2026-12-11, reference-only external links),
`curriculum-map.json` (module
hook: included automatically when present), and `demo-growth-cycle.json`.
Rebuild and redeploy the peer whenever those files change; the snapshot
`generatedAt` field makes staleness visible.

## One-attempt delivery and failure handling

1. The example workspace constructs a frozen allowlisted summary. The teacher sees destination, purpose and exact JSON before deciding. Declining makes no peer request. A second call requires a new preview after an attempted send.
2. On the production main origin only, consent opens a fresh hidden frame at the peer /viewpoint.html page with no referrer. The peer accepts its configured parent only. The sender checks both frame identity and origin before posting the summary once. The receiver accepts one message, runs its local rule-based example and replies to the main origin only. No teacher data is put in a URL or persisted by the receiver. The peer host can see normal web-request metadata when the frame loads.
3. The sender validates the reply, removes the frame, and offers accept, edit or ignore. A 12-second timeout ends the attempt. Continue with local reflection or preview again. No automatic retry or remote fallback.
4. The distinct BYOK conversation uses runtime delegation. The site accepts a compact four-field JSON request for this peer only, shows the full text and removes persistent approval. Only an explicit single-use Allow returns approval. Unexpected requests fail closed. A visitor must still review free text for identifiers. Sending an example to the rule-based receiver cannot establish model quality.

## Release and verification

- Use the pinned generator in README. Keep the peer as a separate root. Publish peer/ first after approval, verify /viewpoint.html and its framing policy, then publish the approved main bundle. Do not include research or raw operational logs in a site artifact. GitHub visibility does not authorize educational reuse.
- Run `python3 checks/public-origins.py` in a fresh environment with Python Playwright and Chromium. Verify both catalogs and exact public allowlists. The hosted bridge URLs redirect to extensionless paths. Both worked during the read-only check.
- Run `python3 checks/peer-fixture.py` for offline regression only. For live acceptance repeat the preview with synthetic evidence on the independently deployed sites. Check cancellation, one exact postMessage, origin, replay refusal, offline fallback, no private fields, and an unchanged original record. Record both deploy IDs. Verify model delegation separately with an authorized, spend-limited key.
- See research/PROGRESS.md for evidence and research/HANDOFF.md for remaining decisions. #9 originally listed framework and example only. The existing nine-read main surface remains open for scope review.

## Public verification checklist

- [x] `GET https://open-educator-peer.pages.dev/` → 200, peer page renders.
- [ ] `GET /agent-manifest.json`, `/open_educator_peer.network.json`,
      `/links.json`, `/public-catalog.json`, `/.well-known/nsdeploy.json`
      → 200 with `Access-Control-Allow-Origin: *`.
- [x] `check_partner.mjs https://open-educator-peer.pages.dev/open_educator_peer
      --origin https://open-educator-web.pages.dev` → OK.
- [x] `check_partner.mjs https://open-educator-web.pages.dev/open_educator_web
      --origin https://open-educator-peer.pages.dev` → OK.
- [ ] In a fresh browser profile on the main site: guided demo → peer preview
      shows exact destination/purpose/payload → decline sends nothing →
      consent sends once → response labelled alternative viewpoint →
      accept/edit/ignore works → confirmed diagnosis unchanged.
- [ ] Network log inspection: no API key, Authorization header to peer origin,
      raw evidence, identity, draft, or saved cycle in any peer request; key
      goes only to the visitor's chosen LLM router.
- [x] External-agent scenario: from the independently hosted main page,
      search the catalog for "backward design"; MOD-C01 returns with source and
      licence fields; a pending resource returns approval + licence-unverified
      status and is not recommended.
- [ ] Failure path: peer origin blocked/unavailable → draft preserved, clear
      next step, no false success.

## Local verification already done

- Official `build_network.mjs` on `peer/open_educator_peer.hocon`: OK, no
  warnings (2 agents, 3 read-only website tools).
- `check_partner.mjs` against locally served peer
  (`http://localhost:8791/open_educator_peer`, caller
  `http://127.0.0.1:8792`): OK.
- `check_partner.mjs` against locally served main site
  (`http://127.0.0.1:8792/open_educator_web`, caller
  `http://localhost:8791`): OK.
- `tests/peer-consent.test.mjs` + `tests/peer-interoperability.test.mjs`:
  payload exclusion, per-call consent, response limits, catalog
  source/licence fields, bridge read-only sharing, manifest/network discovery.

## Unresolved risks

- The new receiver has only fixture evidence. Existing public discovery does not prove its delivery path.
- Live BYOK behaviour of the peer network (real provider, CORS, model output
  shape) is unverified; deterministic `peer.js` preview is contract-only.
  Any future adapter that imports model responses into the structured viewpoint panel must validate them first.
- Catalog is a snapshot; it can drift from main-site JSON until rebuilt and
  redeployed. `generatedAt` must be checked during verification.
- 14 external resources remain pending human approval for reuse (reference-only); 14 original micro-modules and the pilot are creator-approved 2026-12-11;
  discovery keeps pending resources review-only.
