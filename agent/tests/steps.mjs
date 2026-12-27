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
