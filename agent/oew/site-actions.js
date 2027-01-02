// OEW 頁面自己的 site action，只在 OEW 網域執行。內容來自課程檔，建置時產生 unit-1.json。
// OPT-07 九項能力（評量品質審查、素材轉任務、作答診斷、反思引導）是確定性規則，
// 實作在同目錄 capabilities.js（建置時一併複製）；未建的能力不在這裡宣告。
import { capabilities } from "./capabilities.js";

const schemas = {
  assessment_quality_review: {
    description: "評量品質審查：檢查學習目標、評量任務與規準是否對齊，回傳提醒清單。不打分數、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        goal: { type: "string", description: "學習目標原文" },
        task: { type: "string", description: "評量任務原文" },
        criteria: { type: "array", items: { type: "string" }, description: "評量規準，逐條" },
      },
    },
  },
  material_to_task: {
    description: "素材轉任務：把老師貼上的素材整理成任務草稿（題目、步驟、規準）。只用素材原文，不捏造、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["material"],
      properties: {
        material: { type: "string", description: "素材原文" },
        goal: { type: "string", description: "學習目標，可留空" },
      },
    },
  },
  answer_diagnosis: {
    description: "作答診斷：描述一份學生作答看得到的現象與下一步查證。不替學生下結論、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["answer"],
      properties: {
        answer: { type: "string", description: "學生作答原文，不含姓名等識別資訊" },
        expectedPoints: { type: "array", items: { type: "string" }, description: "預期要點，逐條，可留空" },
      },
    },
  },
  reflection_guide: {
    description: "反思引導：把課前預測、課堂觀察與證據並排，回傳對照問題與缺漏提醒。不判定成敗、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        prediction: { type: "string", description: "課前預測原文，可留空" },
        observation: { type: "string", description: "課堂觀察原文，可留空" },
        evidence: { type: "array", items: { type: "string" }, description: "證據，逐條，可留空" },
      },
    },
  },
  adapt_content: {
    description: "內容調整：依原文與目標讀者回傳改寫檢查清單與缺漏提醒。只用原文、不生成改寫稿、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["material"],
      properties: {
        material: { type: "string", description: "要調整的內容原文" },
        audience: { type: "string", description: "目標讀者，例如年級與程度，可留空" },
      },
    },
  },
  scenario_practice: {
    description: "情境練習：依情境、角色與目標句型回傳固定練習流程與觀察點。不判定學生表現、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        scenario: { type: "string", description: "情境原文，可留空" },
        roles: { type: "array", items: { type: "string" }, description: "角色，逐個" },
        targetPattern: { type: "string", description: "目標句型或要練的說法，可留空" },
      },
    },
  },
  plan_path: {
    description: "路徑規劃：依起點、目標與可用時間回傳固定階段路徑與每階段證據點。不保證成效、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        start: { type: "string", description: "起點，學生現在會什麼，可留空" },
        goal: { type: "string", description: "目標原文，可留空" },
        minutes: { type: "number", description: "可用總時間（分鐘），可留空" },
      },
    },
  },
  rehearse_conversation: {
    description: "對話預演：依對話對象與要談的重點回傳開場／追問／收尾固定句框。不代寫整段對話、不收識別資訊、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        counterpart: { type: "string", description: "對話對象身分，例如家長、同事，不含姓名，可留空" },
        points: { type: "array", items: { type: "string" }, description: "要談的重點，逐項" },
      },
    },
  },
  analyze_outcomes: {
    description: "成果分析：彙整老師給的成果證據清單、計數與缺漏提醒並排呈現。不下因果結論、不排名、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        evidence: { type: "array", items: { type: "string" }, description: "成果證據，逐條，不含姓名等識別資訊" },
      },
    },
  },
  check_alignment: {
    description: "目標與證據對齊檢查（OPT-04）：傳入學習目標與證據任務，回傳提醒清單與觸發文字。不打分數、不寫入資料。",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        goal: { type: "string", description: "學習目標原文" },
        evidence_task: { type: "string", description: "證據任務原文：學生做什麼讓老師看得出目標達成" },
        lang: { type: "string", enum: ["zh", "en"], description: "回覆語言，可留空" },
        activities: { type: "string", description: "課堂活動原文，可留空" },
        attempt: { type: "string", description: "作答率標準，可留空" },
        accuracy: { type: "string", description: "正確率標準，可留空" },
        parallel_task: { type: "string", description: "平行任務原文，可留空" },
        scaffold: { type: "string", description: "鷹架與退場方式，可留空" },
      },
    },
  },
};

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
  for (const capability of capabilities) {
    actions.register({
      name: capability.name,
      effect: "read",
      ...schemas[capability.name],
      async execute(input) {
        return capability.run({ ...input, locale: document.documentElement.lang === "en" ? "en" : "zh" });
      },
    });
  }
}
