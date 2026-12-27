// 幾個瀏覽器測試共用的老師操作。
export const UNIT = "/zh/courses/teaching-present-perfect/unit-1";
export const SHEET = "/zh/courses/teaching-present-perfect/unit-3";
export const portfolio = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("oew:portfolio:v1")));

/** 照老師的操作把單元一做完。 */
export async function finishUnit(page, reflection = "練習沒有對準目標。") {
  for (;;) {
    for (const set of await page.locator("main fieldset").all()) await set.locator("input").first().check();
    for (const box of await page.locator("main textarea").all()) await box.fill(reflection);
    const last = await page.locator("text=完成這個單元").count();
    await page.click(last ? "text=完成這個單元" : 'main button:text-is("下一步")');
    if (last) return;
  }
}
