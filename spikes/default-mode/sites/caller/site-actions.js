// 示範呼叫端自己的 local site action。標成 irreversible，runtime 才會先問老師。
export function registerActions(actions) {
  actions.register({
    name: "save_next_step", effect: "irreversible",
    description: "把下一堂課的一小步存在這個頁面。瀏覽器會先請老師確認。",
    inputSchema: { type: "object", additionalProperties: false, required: ["next_step"], properties: { next_step: { type: "string", minLength: 1, maxLength: 200, description: "下一堂課的一小步" } } },
    execute: ({ next_step }) => {
      document.querySelector("#saved").textContent = next_step;
      return { ok: true, saved: next_step };
    },
  });
}
