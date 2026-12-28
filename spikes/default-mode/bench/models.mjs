// 比較用的價格表。Worker 的 allowlist 只剩裁定的模型，所以兩個模型的價格另外放在這裡。
export const BENCH_MODELS = {
  "gpt-oss:120b": { input: 150, cached: 14, output: 600, reasoningEffort: "low" },
  "deepseek-v4.1-flash:1017": { input: 300, cached: 6, output: 1200, reasoningEffort: "none" },
};
