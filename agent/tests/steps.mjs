// 幾個瀏覽器測試共用的老師操作。
export const UNIT = "/zh/courses/teaching-present-perfect/unit-1";
export const SHEET = "/zh/courses/teaching-present-perfect/unit-3";
export const portfolio = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("oew:portfolio:v1")));

/** 回答目前這一步。檢核題從第一個選項試起，直到答對。 */
export async function answerStep(page, reflection, { submit: name = "確認答案", over = "解析" } = {}) {
  for (const set of await page.locator("main fieldset").all()) {
    const submit = set.getByRole("button", { name });
    for (const option of await set.locator("input").all()) {
      await option.check();
      if (!(await submit.count())) break;
      await submit.click();
      if (await set.getByText(over, { exact: true }).count()) break;
    }
  }
  for (const box of await page.locator("main textarea").all()) await box.fill(reflection);
}

/** 照老師的操作把目前打開的單元做完。 */
export async function finishUnit(page, reflection = "練習沒有對準目標。") {
  for (;;) {
    await answerStep(page, reflection);
    const last = await page.locator("text=完成這個單元").count();
    await page.click(last ? "text=完成這個單元" : 'main button:text-is("下一步")');
    if (last) return;
  }
}

/** 示範呼叫端同意前的四個固定答案：困難、教了什麼、學生錯在哪裡、沒有提示時會不會用。 */
export const FIXED = ["take 和 cost 教不會", "用講義比較兩個字，講解後寫選擇題。", "證據：選擇題都對，自己造句就用錯。", "請學生造過一次句子，約一半用錯。"];

/** 在示範呼叫端依序回答固定問題；null 表示按「不知道，跳過」。答完會出現同意卡。 */
export async function answerFixed(page, answers = FIXED) {
  for (const answer of answers) {
    if (answer === null) await page.click('[data-agent-check="skip"]');
    else { await page.fill("#oew-input", answer); await page.press("#oew-input", "Enter"); }
  }
}

/** 示範呼叫端照固定格式排出的送出全文，和 site.js 的 compose 相同。 */
export const composed = (answers = FIXED, fields = ["老師的困難", "教了什麼、怎麼教", "學生錯在哪裡", "沒有提示時會不會自己用"]) =>
  fields.map((field, i) => `${field}：${answers[i] ?? "不知道"}`).join("\n");
