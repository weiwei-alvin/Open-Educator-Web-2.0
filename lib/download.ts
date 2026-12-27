/** Hands the reader a file made in this page. Nothing is uploaded. */
export function download(name: string, type: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** 2026-12-27 as a day in the reader's language. */
export const formatDay = (day: string, locale: "zh" | "en") =>
  new Date(day).toLocaleDateString(locale === "zh" ? "zh-TW" : "en", { dateStyle: "medium", timeZone: "UTC" });

/** 2026-12-27, in the reader's time zone. */
export const fileDate = (date = new Date()) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((part) => String(part).padStart(2, "0")).join("-");

export const formatDate = (iso: string, locale: "zh" | "en") =>
  new Date(iso).toLocaleString(locale === "zh" ? "zh-TW" : "en", { dateStyle: "medium", timeStyle: "short" });
