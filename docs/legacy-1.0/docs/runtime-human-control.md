# Runtime human control and observable execution

Scope: the main OEW and peer browser runtimes; does not expand the published action catalog or grant new agent permissions. Based on the pinned [Worldwide Agentic Web MVP specification](https://github.com/cognizant-ai-labs/agentic-web/blob/c664b0f2a7b8bb9a7d2a82468dfe474c4725001a/docs/worldwide_agentic_web_mvp_spec.md), sections 3.1, 3.2 and 5. This is an implementation check, not third-party certification.

| Control | Implementation and evidence |
| --- | --- |
| Observable execution | The default-open Agent activity & approvals panel is outside Developer mode. Real trace spans show agents, model/router, origin, tool, delegation, decisions and action receipts. Rows change as spans complete. No invented reasoning or raw model streams in the activity log. |
| User-owned writes | Both reversible and irreversible website tools require explicit confirmation. Schema-validated private snapshot; exact destination, arguments and request ID displayed in review. Missing, nonboolean or negative decisions do not run an action. |
| External contact | Fresh explicit one-time consent before peer contact and third-party MCP discovery/invocation. MCP invocation displays tool name and arguments. OEW's existing de-identified peer policy remains in force; partner writes and direct external REST calls are not enabled. |
| Redirects and artifacts | Network asset, model, MCP and direct REST fetches reject redirects; published network artifacts must belong to the publishing origin. No implicit consent to a new origin. |
| Receipts | Receipt request ID matches preview. Rejected, unknown and unverified business outcomes are distinct. Unknown writes are blocked from repeat in the current runtime instance; reload does not prove the prior outcome. |
| Privacy | Activity and exported trace are allowlisted metadata, not prompts, arguments, results, headers or provider error bodies. Known credentials are redacted from metadata. The specific approval preview shows the actual data to be sent or changed. New Chat clears the activity log; the existing records-deleted event clears main-site log. |

Verification: `node --test tests/*.test.mjs` and `node checks/build-networks.mjs <pinned-agentic-web-checkout>`. The scripted model and DOM fixtures do not verify a real BYOK connection or a live deployed browser. Before release, use a real user-controlled provider in staging, confirm a draft once and decline a save, then verify the peer authorization on the actual two origins. Do not use real student identifiers. Review and merge/deploy separately.
