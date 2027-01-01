import assert from "node:assert/strict";
import { test } from "node:test";
import { makeSiteBackup } from "../lib/backup.ts";
import {
  CALIBRATION_KEY,
  calibrationSummary,
  dismissCheck,
  emptyCalibration,
  isDismissed,
  parseCalibration,
  visibleChecks,
} from "../lib/portfolio/check-calibration.ts";
import { checkIds, checkSheet } from "../lib/portfolio/checks.ts";
import type { Sheet, SheetField } from "../lib/portfolio/record.ts";
import { worksheet as enText } from "../messages/en/worksheet.ts";
import { worksheet as zhText } from "../messages/zh/worksheet.ts";

/**
 * D-17 false-positive case set. Good plans across English, Mandarin, history,
 * maths and science (Chinese and English wording) must draw no reminder;
 * plans with one obvious misalignment must draw exactly that reminder.
 * Recorded result for this set: false positives 0/10 good plans (0%),
 * obvious problems caught 12/12. This is a hand-written case set, not
 * classroom evidence; see docs/checks-calibration.md.
 */
type Fields = Record<SheetField, string>;
const plan = (fields: Partial<Fields>): Sheet => ({
  example: null,
  prefill: {},
  answers: {
    topic: "主題",
    next_step: "下一堂課先試一次",
    prediction: "一半的學生會做到",
    compare_later: "和預測對照",
    attempt: "28 人中至少 24 人嘗試",
    accuracy: "八成做到",
    scaffold: "第二週拿掉提示",
    ...fields,
  },
});
const ids = (sheet: Sheet) => checkSheet(sheet, {}).map(({ id }) => id);

const good: Record<string, Fields> = {
  "英文（中文教案）": {
    topic: "現在完成式",
    outcome: "學生能用現在完成式寫出三句自己的經歷，並說給同伴聽",
    evidence_task: "不給句型，寫一段話介紹自己做過的事",
    attempt: "28 人中至少 24 人寫滿三句",
    accuracy: "寫出的句子八成用對現在完成式",
    activities: "1. 討論經歷\n2. 造句\n3. 對話練習",
    scaffold: "第一週給句型，第二週拿掉",
    parallel_task: "換一個主題，寫一段話介紹家人做過的事",
    next_step: "下一堂課先試一次",
    prediction: "一半的學生會做到",
    compare_later: "和預測對照",
  },
  "English (English plan)": {
    topic: "Present perfect",
    outcome: "Students write three sentences about their own experiences and tell a partner",
    evidence_task: "No sentence frames. Students write a paragraph about things they have done.",
    attempt: "At least 24 of 28 students write three sentences",
    accuracy: "Eight in ten sentences use the present perfect correctly",
    activities: "1. Discuss experiences\n2. Write sentences\n3. Conversation practice",
    scaffold: "Sentence frames in week one, removed in week two",
    parallel_task: "Write a paragraph about things a family member has done",
    next_step: "Try it next lesson",
    prediction: "Half the class will manage it",
    compare_later: "Compare with the prediction",
  },
  "華語（中文教案）": {
    topic: "課文複述與改寫",
    outcome: "學生能朗讀課文、複述大意並改寫結尾",
    evidence_task: "不看課本，複述大意後續寫一段結尾",
    attempt: "全班至少八成完成複述",
    accuracy: "複述內容七成與原文大意相符",
    activities: "1. 朗讀\n2. 討論大意\n3. 仿寫一段",
    scaffold: "先給生詞表，第二次拿掉",
    parallel_task: "換一篇短文，複述並改寫結尾",
    next_step: "下一堂課先試一次",
    prediction: "一半的學生會做到",
    compare_later: "和預測對照",
  },
  "Mandarin (English plan)": {
    topic: "Retelling a text",
    outcome: "Students retell the main idea and rewrite the ending",
    evidence_task: "Without the text, students retell the story and rewrite the ending.",
    attempt: "At least 24 of 28 students retell the story",
    accuracy: "Seven in ten retellings keep the main idea",
    activities: "1. Read aloud and discuss\n2. Retell in pairs\n3. Rewrite one paragraph",
    scaffold: "Word list first, removed the second time",
    parallel_task: "Retell a different short text and rewrite its ending",
    next_step: "Try it next lesson",
    prediction: "Half the class will manage it",
    compare_later: "Compare with the prediction",
  },
  "歷史（中文教案）": {
    topic: "史料的可信度",
    outcome: "學生能比對兩則史料，並論證哪一則較可信",
    evidence_task: "引用兩則史料，寫出主張並論證哪一則較可信",
    attempt: "28 人中至少 24 人寫出主張",
    accuracy: "八成的主張有引用史料支持",
    activities: "1. 史料比對\n2. 辯論\n3. 寫主張",
    scaffold: "先給比對表，第二次自己列",
    parallel_task: "換一組史料，寫出主張並論證",
    next_step: "下一堂課先試一次",
    prediction: "一半的學生會做到",
    compare_later: "和預測對照",
  },
  "History (English plan)": {
    topic: "Trusting sources",
    outcome: "Students compare two sources and argue which is more trustworthy",
    evidence_task: "Cite two sources and argue in writing which is more trustworthy",
    attempt: "At least 24 of 28 students write a claim",
    accuracy: "Eight in ten claims cite a source",
    activities: "1. Compare sources\n2. Debate\n3. Write a claim",
    scaffold: "Comparison table first, students make their own the second time",
    parallel_task: "Argue from a new pair of sources, citing both",
    next_step: "Try it next lesson",
    prediction: "Half the class will manage it",
    compare_later: "Compare with the prediction",
  },
  "數學（中文教案）": {
    topic: "等差數列的公式",
    outcome: "學生能推導等差數列公式，並證明它對新的題目也成立",
    evidence_task: "不用計算機，列式計算並寫出推導過程",
    attempt: "28 人中至少 24 人列出算式",
    accuracy: "八成的推導步驟正確",
    activities: "1. 作圖找規律\n2. 推導公式\n3. 討論證明方式",
    scaffold: "先給前三項的提示，第二題拿掉",
    parallel_task: "換一組數字，推導並證明公式",
    next_step: "下一堂課先試一次",
    prediction: "一半的學生會做到",
    compare_later: "和預測對照",
  },
  "Maths (English plan)": {
    topic: "Arithmetic sequences",
    outcome: "Students derive the formula, prove it for a new case and calculate the tenth term",
    evidence_task: "Show the derivation in writing and calculate a new term",
    attempt: "At least 24 of 28 students set up the calculation",
    accuracy: "Eight in ten derivations are correct",
    activities: "1. Graph the pattern\n2. Derive the formula\n3. Discuss the proof",
    scaffold: "First three terms given, removed for the second problem",
    parallel_task: "Derive and prove the formula for a different sequence",
    next_step: "Try it next lesson",
    prediction: "Half the class will manage it",
    compare_later: "Compare with the prediction",
  },
  "科學（中文教案）": {
    topic: "水溫的變化",
    outcome: "學生能提出假設、設計實驗、測量水溫並分析數據，論證結論",
    evidence_task: "不看公式表，提出假設後測量三次、繪製圖表並寫出結論的理由",
    attempt: "每組至少測量三次，28 人中 24 人交出紀錄",
    accuracy: "八成的圖表標示正確",
    activities: "1. 提出假設\n2. 做實驗記錄數據\n3. 分析圖表並討論結論",
    scaffold: "先給紀錄表格式，第二次自己設計",
    parallel_task: "換一個變因，重新測量並論證結論是否相同",
    next_step: "下一堂課先試一次",
    prediction: "一半的學生會做到",
    compare_later: "和預測對照",
  },
  "Science (English plan)": {
    topic: "Water temperature",
    outcome: "Students hypothesize, measure the temperature, graph the results and analyze the data",
    evidence_task: "Measure three times, graph the results and argue for a conclusion in writing",
    attempt: "At least 24 of 28 students record three measurements",
    accuracy: "Eight in ten graphs are labelled correctly",
    activities: "1. Design an experiment\n2. Measure and record data\n3. Analyze the graph and discuss",
    scaffold: "Recording table given first, students design their own the second time",
    parallel_task: "Change one variable, measure again and argue whether the conclusion holds",
    next_step: "Try it next lesson",
    prediction: "Half the class will manage it",
    compare_later: "Compare with the prediction",
  },
};

test("good plans in five subjects draw no reminder (false positives 0/10)", () => {
  const flagged = Object.entries(good).filter(([, fields]) => ids(plan(fields)).length > 0);
  assert.deepEqual(
    flagged.map(([name, fields]) => [name, ids(plan(fields))]),
    [],
  );
  assert.equal(flagged.length / Object.keys(good).length, 0);
});

const bad: [string, Sheet, string][] = [
  ["歷史成果只有了解", plan({ ...good["歷史（中文教案）"], outcome: "學生了解清代的歷史發展" }), "vague-outcome"],
  ["華語成果只有知道", plan({ ...good["華語（中文教案）"], outcome: "學生知道生詞的意思" }), "vague-outcome"],
  ["English vague outcome", plan({ ...good["English (English plan)"], outcome: "Students understand the present perfect" }), "vague-outcome"],
  ["數學證據只有選擇題", plan({ ...good["數學（中文教案）"], evidence_task: "二十題選擇題" }), "evidence-recognition"],
  ["Maths evidence is only a quiz", plan({ ...good["Maths (English plan)"], evidence_task: "A multiple-choice quiz" }), "evidence-recognition"],
  ["科學活動只有填空配對", plan({ ...good["科學（中文教案）"], activities: "1. 填空\n2. 配對" }), "activities-recognition"],
  ["英文證據附句型", plan({ ...good["英文（中文教案）"], evidence_task: "看著句型寫三句現在完成式句子" }), "evidence-prompted"],
  ["正確率沒有數字", plan({ ...good["英文（中文教案）"], accuracy: "用對的句子很多" }), "measure-no-number"],
  ["嘗試率沒填", plan({ ...good["英文（中文教案）"], attempt: "" }), "measure-incomplete"],
  ["沒寫何時拿掉提示", plan({ ...good["歷史（中文教案）"], scaffold: "" }), "scaffold-missing"],
  ["沒有平行任務", plan({ ...good["科學（中文教案）"], parallel_task: "" }), "parallel-missing"],
  [
    "平行任務與證據相同",
    plan({ ...good["數學（中文教案）"], parallel_task: good["數學（中文教案）"].evidence_task }),
    "parallel-same",
  ],
];

test("obvious problems are still caught, one reminder each (12/12)", () => {
  for (const [name, sheet, expected] of bad) assert.deepEqual(ids(sheet), [expected], name);
});

test("cross-subject action verbs count as producing, lookalikes do not", () => {
  const base = good["歷史（中文教案）"];
  for (const verb of ["推導公式", "論證主張", "史料比對", "考證出處", "朗讀課文", "複述大意", "改寫結尾", "測量水溫", "分析數據", "證明定理"]) {
    assert.deepEqual(ids(plan({ ...base, outcome: `學生理解內容，並${verb}` })), [], verb);
  }
  for (const verb of ["derive a formula", "argue a claim", "compare sources", "retell a story", "measure the temperature", "analyze data"]) {
    assert.deepEqual(
      ids(plan({ ...good["History (English plan)"], outcome: `Students understand and can ${verb}` })),
      [],
      verb,
    );
  }
  assert.deepEqual(ids(plan({ ...base, outcome: "學生了解實驗室的規則" })), ["vague-outcome"]);
  assert.deepEqual(ids(plan({ ...base, outcome: "學生知道說明書的內容" })), ["vague-outcome"]);
});

test("every reminder carries its trigger words", () => {
  const vagueCheck = checkSheet(plan({ ...good["歷史（中文教案）"], outcome: "學生了解清代的歷史發展" }), {})[0];
  assert.deepEqual(vagueCheck.matched, ["了解"]);

  const recognition = checkSheet(plan({ ...good["數學（中文教案）"], evidence_task: "二十題選擇題" }), {})[0];
  assert.deepEqual(recognition.matched, ["選擇題"]);
  assert.ok(recognition.context?.includes("推導") && recognition.context?.includes("證明"));

  const prompted = checkSheet(
    plan({ ...good["英文（中文教案）"], evidence_task: "看著句型寫三句現在完成式句子" }),
    {},
  )[0];
  assert.deepEqual(prompted.matched, ["句型"]);

  const missing = checkSheet(plan({ ...good["歷史（中文教案）"], scaffold: "" }), {})[0];
  assert.deepEqual(missing.matched, []);
});

test("marking a reminder not applicable hides only the same trigger, locally", () => {
  const [check] = checkSheet(plan({ ...good["數學（中文教案）"], evidence_task: "二十題選擇題" }), {});
  const once = dismissCheck(emptyCalibration, check, new Date("2027-01-01T00:00:00Z"));
  assert.ok(isDismissed(once, check));
  assert.deepEqual(visibleChecks([check], once), []);

  // Different trigger words bring the reminder back.
  const [other] = checkSheet(plan({ ...good["數學（中文教案）"], evidence_task: "十題是非題" }), {});
  assert.ok(!isDismissed(once, other));

  const twice = dismissCheck(once, check, new Date("2027-01-02T00:00:00Z"));
  assert.deepEqual(calibrationSummary(twice), { total: 2, byCheck: { "evidence-recognition": 2 } });

  assert.deepEqual(parseCalibration(JSON.stringify(twice)), twice);
  assert.deepEqual(parseCalibration("not json"), emptyCalibration);
  assert.deepEqual(parseCalibration('{"schema":"oew.check-calibration/0.1","dismissals":[{"check":"nope"}]}'), {
    schema: "oew.check-calibration/0.1",
    dismissals: [],
  });

  // The marks ride along in the site backup, so they can be reviewed for calibration.
  const backup = makeSiteBackup({ [CALIBRATION_KEY]: JSON.stringify(twice) }, "test");
  assert.equal(backup.records[CALIBRATION_KEY], JSON.stringify(twice));
});

test("trigger reasons and the not-applicable mark exist in both languages, addressed as 您", () => {
  for (const text of [zhText, enText]) {
    assert.deepEqual(Object.keys(text.check.reason).sort(), [...checkIds].sort());
    assert.ok(text.check.dismiss.length > 0 && text.check.dismissed.includes("{n}"));
  }
  assert.equal(zhText.check.dismiss, "這項提醒不適用");
  assert.ok(!JSON.stringify(zhText.check).replaceAll("您", "").includes("你"));
});
