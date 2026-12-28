// 預設模式的硬規則（2026-12-28 改 Cloudflare Workers AI 免費額度）。
// 免費額度以每日 neurons 計，無法逐次精算，所以用「每日請求上限」保護：
// 上限寫死、環境變數只能調低。超限就降固定規則模式並明說，不產生費用。
export const HARD = {
  requestsPerDay: 200,
  requestsPerHour: 60,
  requestsPerSession: 30,
  sessionsPerIpPerDay: 10,
};

// 單次輸出上限，寫死。
export const MAX_OUTPUT_TOKENS = 1500;
export const MAX_BODY_BYTES = 64 * 1024;

// 實際呼叫的 Workers AI 模型。選 Llama 3.3 70B：官方文件確認支援 function calling
// 與 JSON mode（agent 委派與假設 schema 都需要）；Qwen2.5-Coder 是程式專用、
// 未列 function calling，中文雖好但工具呼叫不可靠。
export const AI_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

// 客戶端（network 定義）送來的模型名。舊名保留相容已部署的 network，
// 一律映射到 AI_MODEL；回應的 model 欄位填實際模型 AI_MODEL（見 sse.js）。
export const MODELS = {
  [AI_MODEL]: {},
  "deepseek-v4.1-flash:1017": {},
};

export function limitsFrom(env = {}) {
  const lower = (value, hard) => {
    const n = Number(value);
    return value !== undefined && value !== "" && Number.isFinite(n) && n >= 0 ? Math.min(Math.floor(n), hard) : hard;
  };
  return {
    day: lower(env.LIMIT_REQUESTS_DAY, HARD.requestsPerDay),
    hour: lower(env.LIMIT_REQUESTS_HOUR, HARD.requestsPerHour),
    session: lower(env.LIMIT_REQUESTS_SESSION, HARD.requestsPerSession),
    sessionsPerIpPerDay: lower(env.LIMIT_IP_SESSIONS, HARD.sessionsPerIpPerDay),
  };
}
