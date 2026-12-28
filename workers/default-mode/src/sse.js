// OpenAI 相容 SSE：文字或 tool_calls 一次送出，再送 finish 與 [DONE]。
// model 欄位一律填實際呼叫的模型（AI_MODEL），不照客戶端送來的舊名回。
import { AI_MODEL } from "./policy.js";

export function sse({ text, toolCalls }) {
  const event = (data) =>
    `data: ${JSON.stringify({ id: "oew", object: "chat.completion.chunk", model: AI_MODEL, ...data })}\n\n`;
  const delta = toolCalls?.length
    ? {
        role: "assistant",
        content: text || null,
        tool_calls: toolCalls.map((t, i) => ({
          index: i,
          id: t.id || `call_${i}`,
          type: "function",
          function: {
            name: t.name || t.function?.name || "",
            arguments:
              typeof (t.arguments ?? t.function?.arguments) === "string"
                ? (t.arguments ?? t.function.arguments)
                : JSON.stringify(t.arguments ?? t.function?.arguments ?? {}),
          },
        })),
      }
    : { role: "assistant", content: text };
  return (
    event({ choices: [{ index: 0, delta }] }) +
    event({ choices: [{ index: 0, delta: {}, finish_reason: toolCalls?.length ? "tool_calls" : "stop" }] }) +
    "data: [DONE]\n\n"
  );
}
