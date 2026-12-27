import { register } from "node:module";
import { MessageChannel } from "node:worker_threads";

/** 註冊模組載入掛鉤；每載入一個 http 模組就呼叫 onLoad(url)。 */
export function registerHttpLoader(onLoad) {
  const { port1, port2 } = new MessageChannel();
  port1.on("message", onLoad);
  port1.unref();
  register("./http-loader.mjs", { parentURL: import.meta.url, data: { port: port2 }, transferList: [port2] });
}
