import { getStoryAction } from "../story.js";
// 只分享公開讀取；任何網站都能讀，因為它只回傳公開頁上的故事。
export function registerActions(actions) { actions.register(getStoryAction({ availability: "bridge", callerOrigins: ["*"] })); }
