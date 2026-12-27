/**
 * The demo caller's origin, read when the site is built. agent/build.mjs builds the caller with
 * the same variable and default, and refuses to build a deployment without it.
 */
export const callerOrigin = new URL(process.env.CALLER_ORIGIN || "http://127.0.0.1:3001").origin;
