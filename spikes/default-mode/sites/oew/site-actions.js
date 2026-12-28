import { getStoryAction } from "./story.js";
export function registerActions(actions) { actions.register(getStoryAction()); }
