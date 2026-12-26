// 測試用假資料，不是任何老師的真實經歷。
const STORIES = { "test-story": { label: "測試用假資料", text: "一位虛構的老師發現，學生選擇題全對，自己說句子時卻把 take 和 cost 用反。" } };
export function getStoryAction(extra = {}) {
  return {
    name: "get_story", effect: "read",
    description: "讀取一則公開故事。目前只有測試用假資料。",
    inputSchema: { type: "object", additionalProperties: false, required: ["story_id"], properties: { story_id: { type: "string", enum: Object.keys(STORIES), description: "故事代號" } } },
    execute: ({ story_id }) => ({ ok: true, ...STORIES[story_id], servedBy: location.origin }),
    ...extra,
  };
}
