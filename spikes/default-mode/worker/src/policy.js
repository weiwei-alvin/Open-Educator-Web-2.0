// 預設模式的硬規則。環境變數只能把上限調低，不能調高。
export const HARD = {
  monthUsd: 20,
  dayUsd: 3,
  hourUsd: 1,
  sessionUsd: 0.05,
  sessionsPerIpPerDay: 10,
};

// 單次輸出上限（含思考 token），寫死。
export const MAX_OUTPUT_TOKENS = 1500;
export const MAX_BODY_BYTES = 64 * 1024;

// 每 1 token 的價格，單位 nano-USD（US$1 = 1e9）。US$0.15／百萬 token = 150。
// 來源：https://ollama.com/pricing（2026-12-25 的頁面快取）。DeepSeek 一律用尖峰價，寧可高估。
// 只放戴良維裁定的模型，並鎖定版本（2026-12-26）。
export const MODELS = {
  "deepseek-v4.1-flash:1017": { input: 300, cached: 6, output: 1200, reasoningEffort: "none" },
};

export const NANO = 1e9;

// 2026-12-26 用實際帳單對照：帳單比 token 單價多，平均每次呼叫約 US$0.000005，像是逐次進位到 US$0.00001。
// 每次呼叫多算 US$0.00001，寧可高估。
export const PER_CALL = 10_000;

export function limitsFrom(env = {}) {
  const lower = (value, hard) => {
    const n = Number(value);
    return value !== undefined && value !== "" && Number.isFinite(n) && n >= 0 ? Math.min(n, hard) : hard;
  };
  return {
    month: Math.floor(lower(env.LIMIT_MONTH_USD, HARD.monthUsd) * NANO),
    day: Math.floor(lower(env.LIMIT_DAY_USD, HARD.dayUsd) * NANO),
    hour: Math.floor(lower(env.LIMIT_HOUR_USD, HARD.hourUsd) * NANO),
    session: Math.floor(lower(env.LIMIT_SESSION_USD, HARD.sessionUsd) * NANO),
    sessionsPerIpPerDay: lower(env.LIMIT_IP_SESSIONS, HARD.sessionsPerIpPerDay),
  };
}

// 最壞情況：每個 UTF-8 byte 都算一個 token，加上對話模板的固定開銷，輸出用滿上限。
export function worstCaseCost(model, inputBytes, table = MODELS) {
  const p = table[model];
  return (inputBytes + 1000) * p.input + MAX_OUTPUT_TOKENS * p.output + PER_CALL;
}

export function actualCost(model, usage, table = MODELS) {
  const p = table[model];
  const count = (v) => (Number.isFinite(v) && v >= 0 ? v : 0);
  const prompt = count(usage.prompt_tokens);
  const cached = Math.min(prompt, count(usage.prompt_tokens_details?.cached_tokens));
  return (prompt - cached) * p.input + cached * p.cached + count(usage.completion_tokens) * p.output + PER_CALL;
}
