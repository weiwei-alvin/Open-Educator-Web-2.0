// OEW 頁面自己的 site action，只在 OEW 網域執行。內容來自課程檔，建置時產生 unit-1.json。
export function registerActions(actions) {
  actions.register({
    name: "open_unit",
    effect: "read",
    description: "在 OEW 頁面上放一個打開單元的連結，並回傳單元的內容重點與審查狀態。不會寫入任何資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["unit_id"],
      properties: { unit_id: { type: "string", enum: ["unit-1"], description: "單元代號" } },
    },
    async execute({ unit_id }) {
      const response = await fetch(new URL(`./${unit_id}.json`, import.meta.url));
      if (!response.ok) return { ok: false, reason: "讀不到這個單元。" };
      const unit = (await response.json())[document.documentElement.lang === "en" ? "en" : "zh"];
      window.dispatchEvent(new CustomEvent("oew:open-unit", { detail: { title: unit.title, path: unit.path } }));
      return { ok: true, ...unit, servedBy: location.origin };
    },
  });
}
