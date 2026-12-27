// 微課程的對話畫面。OEW 頁面與示範呼叫端共用，底下跑官方參考 runtime 的 Engine（runtime 檔案不改）。
// 官方介面的同意卡只顯示 140 字、只有英文，所以畫面自己做；執行、委派與同意的規則都還是 runtime 的。
import { Engine } from "../runtime/engine.js";
import { checkHypotheses, scriptedHypotheses } from "./hypotheses.js";

const element = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

/**
 * 替送往 Worker 的請求加上 session 代號，並回報 Worker 說的模式。
 * runtime 不帶 session，也不讀回應標頭，所以包住 fetch。
 */
function watchDefaultMode(router, onScripted) {
  const KEY = "oew-default-session";
  let session = null;
  try { session = sessionStorage.getItem(KEY); } catch { /* 瀏覽器不讓存 */ }
  if (!session) {
    session = crypto.randomUUID();
    try { sessionStorage.setItem(KEY, session); } catch { /* 只在這一頁有效 */ }
  }
  const original = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    const url = typeof input === "string" ? input : input.url || String(input);
    if (!url.startsWith(`${router}/`)) return original(input, init);
    const headers = new Headers(init.headers);
    headers.set("X-OEW-Session", session);
    let response;
    try {
      response = await original(input, { ...init, headers });
    } catch (error) {
      if (!init.signal?.aborted) onScripted("model_unavailable");
      throw error;
    }
    if (response.headers.get("X-OEW-Mode") === "scripted") onScripted(response.headers.get("X-OEW-Reason"));
    else if (!response.ok) onScripted("model_unavailable");
    return response;
  };
  return () => { globalThis.fetch = original; };
}

/**
 * options:
 *   base       agent-manifest.json 所在的資料夾
 *   language   "zh" 或 "en"
 *   strings    畫面文字
 *   unitUrl    固定規則模式下，老師自己按的單元一連結
 *   initialText 先填進輸入框的文字；老師按送出前不會送出
 *   openUnit   { action, run }：打開單元要先經老師確認的頁面用這個，取代 unitUrl
 *   actionDetails 確認視窗裡要多顯示的內容，回傳一個節點
 *   onChosen   老師確認假設時呼叫：{ messages, picked, text, mode }
 *   onScripted 沒有 AI 假設可用時呼叫：{ messages, unsent }，由頁面接手，不放通用的假設卡
 * 回傳 { engine, add, receive, dispose }。add 把一張卡放進對話；
 * receive 把別頁交回的資料交給 AI，等手上的這一輪做完才送，額度用完就不送。
 */
export async function mountChat(root, { base, language, strings: t, unitUrl, openUnit, actionDetails, initialText = "", onChosen, onScripted }) {
  const log = element("div", { className: "oew-log", role: "log" });
  const status = element("p", { className: "oew-status" });
  status.setAttribute("role", "status");
  const input = element("textarea", { id: "oew-input", rows: 4, autocomplete: "off", placeholder: t.placeholder });
  input.dataset.agentCheck = "input";
  input.value = initialText;
  const send = element("button", { type: "submit", textContent: t.sendFirst });
  send.dataset.agentCheck = "send";
  const form = element("form", { className: "oew-form" },
    element("label", { htmlFor: "oew-input", textContent: t.label }), input,
    element("p", { className: "oew-note", id: "oew-disclosure", textContent: t.disclosure }), send);
  input.setAttribute("aria-describedby", "oew-disclosure");
  root.classList.add("oew-chat");
  root.replaceChildren(log, status, form);

  const manifest = await (await fetch(`${base}/agent-manifest.json`)).json();
  let busy = false;
  let turn = Promise.resolve(); // 最近一輪
  let started = false;
  let invited = false; // 這段對話已經成功邀請過 OEW
  let scriptedReason = null; // 這一輪 Worker 回報的原因
  const messages = []; // 老師自己打的話，不含選假設時程式代寫的那一句
  let ended = false; // 額度或模型的問題：之後不再送給 AI

  const add = (node) => { log.append(node); node.scrollIntoView({ block: "nearest" }); return node; };
  const say = (who, text) => add(element("div", { className: `oew-message oew-${who}` },
    element("p", { className: "oew-who", textContent: who === "teacher" ? t.you : t.assistant }),
    element("p", { className: "oew-text", textContent: text })));
  const notice = (text) => add(element("p", { className: "oew-notice", textContent: text }));

  const unwatch = watchDefaultMode(manifest.llm_router.base_url, (reason) => { scriptedReason ||= reason || "model_unavailable"; });
  // 金鑰永遠是空的：預設模式不收訪客金鑰，也不讀瀏覽器裡存過的設定。
  const engine = new Engine({ originUrl: base, sandboxWorkerUrl: new URL("../runtime/sandbox-worker.js", import.meta.url).href });

  // --- 邀請別的網站：顯示完整的送出內容，一段對話只邀請一次 ---
  engine.onConsent = (info) => {
    if (invited) {
      notice(t.alreadyInvited);
      return Promise.resolve("decline");
    }
    status.textContent = t.waitingConsent;
    return new Promise((resolve) => {
      const title = element("h3", { textContent: t.consentTitle.replace("{name}", info.peerLabel), tabIndex: -1 });
      const allow = element("button", { type: "button", textContent: t.consentAllow });
      const decline = element("button", { type: "button", className: "oew-quiet", textContent: t.consentDecline });
      const actions = element("div", { className: "oew-actions" }, allow, decline);
      const card = add(element("section", { className: "oew-card oew-consent" }, title,
        element("p", { textContent: t.consentTo.replace("{host}", info.peerOrigin) }),
        element("h4", { textContent: t.consentSent }),
        element("blockquote", { className: "oew-request", textContent: info.requestText }),
        element("p", { textContent: t.consentPath }),
        element("p", { textContent: t.consentNotSent }), actions));
      card.setAttribute("aria-label", title.textContent);
      title.focus();
      const answer = (decision, text) => () => {
        actions.replaceWith(element("p", { className: "oew-answer", textContent: text }));
        if (decision === "allow") invited = true;
        status.textContent = t.working;
        resolve(decision);
      };
      allow.addEventListener("click", answer("allow", t.consentAllowed), { once: true });
      decline.addEventListener("click", answer("decline", t.consentDeclined), { once: true });
    });
  };

  // --- 不能復原的 site action：先問老師 ---
  engine.onActionConfirm = (items) => new Promise((resolve) => {
    const title = element("h3", { textContent: t.actionTitle, tabIndex: -1, autofocus: true });
    const yes = element("button", { type: "button", textContent: t.actionYes });
    const no = element("button", { type: "button", className: "oew-quiet", textContent: t.actionNo });
    const dialog = element("dialog", { className: "oew-dialog" }, title,
      ...items.map((item) => element("p", { textContent: t.actions?.[item.action] || `${item.action} (${item.origin}) ${JSON.stringify(item.arguments)}` })),
      actionDetails?.(items) ?? "",
      element("div", { className: "oew-actions" }, yes, no));
    yes.addEventListener("click", () => dialog.close("yes"));
    no.addEventListener("click", () => dialog.close("no"));
    dialog.addEventListener("close", () => { dialog.remove(); resolve(dialog.returnValue === "yes"); });
    document.body.append(dialog);
    dialog.showModal();
  });

  // --- 誰正在工作 ---
  const onTrace = ({ detail: event }) => {
    if (event.phase !== "start" || event.kind !== "agent" || !t.agents[event.agent]) return;
    status.textContent = t.agents[event.agent];
  };
  engine.trace.addEventListener("event", onTrace);

  // --- 單元連結 ---
  const onOpenUnit = ({ detail }) => {
    if (!openUnit) {
      add(element("p", { className: "oew-unit" },
        element("a", { href: detail.url || detail.path, target: "_blank", rel: "noopener", textContent: t.openUnit })));
      return;
    }
    // 分頁被擋下或關掉時，老師可以自己再打開；內容一樣先看過。
    const button = element("button", { type: "button", textContent: t.openUnit });
    button.addEventListener("click", async () => {
      if (await engine.onActionConfirm([{ action: openUnit.action }])) openUnit.run();
    });
    add(element("p", { className: "oew-unit" }, button));
  };
  window.addEventListener("oew:open-unit", onOpenUnit);

  // --- 假設卡：老師選一個，或自己改寫 ---
  function hypothesisCard(result) {
    const scripted = result.mode === "scripted";
    const name = `hypothesis-${log.childElementCount}`;
    const edit = element("textarea", { id: `${name}-edit`, rows: 3, autocomplete: "off" });
    let chosen;
    const options = result.hypotheses.map((item) => {
      const radio = element("input", { type: "radio", name });
      radio.addEventListener("change", () => { chosen = item; edit.value = item.text; });
      return element("div", { className: "oew-hypothesis" },
        element("label", {}, radio, element("span", { textContent: item.text })),
        element("dl", {}, ...[["support", item.support], ["counter", item.counter_evidence], ["missing", item.missing]]
          .flatMap(([key, value]) => [element("dt", { textContent: t[key] }), element("dd", { textContent: value })])));
    });
    const problem = element("p", {});
    problem.setAttribute("role", "status");
    const choose = element("button", { type: "submit", textContent: t.choose });
    const card = element("form", { className: "oew-card" },
      element("h3", { textContent: t.hypothesesTitle }),
      element("p", { className: "oew-mode", textContent: scripted ? t.modeScripted : t.modeAgent }),
      ...options,
      element("label", { htmlFor: edit.id, textContent: t.edit }), edit, choose, problem);
    card.addEventListener("submit", (event) => {
      event.preventDefault();
      if (busy) return;
      const picked = edit.value.trim();
      if (!picked) { problem.textContent = t.chooseFirst; edit.focus(); return; }
      for (const control of card.elements) control.disabled = true;
      problem.textContent = t.chosen;
      onChosen?.({ messages: [...messages], picked: chosen, text: picked, mode: result.mode });
      if (ended) onOpenUnit({ detail: { url: unitUrl } }); // 沒有 AI 可用，由老師自己打開
      else run(t.pickMessage.replace("{text}", picked), { typed: false });
    });
    return card;
  }

  /** 固定規則版本：頁面有自己的選項就交給頁面，沒有就放通用的假設卡。 */
  function showScripted(result = scriptedHypotheses(language)) {
    if (onScripted) onScripted({ messages: [...messages], unsent: input.value.trim() });
    else add(hypothesisCard(result));
  }

  function endWithScripted(reason) {
    ended = true;
    notice(t.reasons[reason] || t.reasons.model_unavailable);
    form.hidden = true;
    status.textContent = t.scriptedStatus;
  }

  /** 這一輪有沒有請診斷員工作，以及它交出的假設能不能用。 */
  function diagnosis(events) {
    const asked = events.some((e) => (e.kind === "remote_call" || (e.kind === "agent" && e.agent === "challenge_diagnoser")) && e.phase === "start");
    const answer = events.findLast((e) => e.kind === "agent_result" && e.agent === "challenge_diagnoser");
    return { asked, value: answer ? checkHypotheses(answer.text).value : null };
  }

  const run = (...args) => (turn = runTurn(...args));

  async function runTurn(text, { typed = true, shown = true } = {}) {
    busy = true;
    started = true;
    send.disabled = true;
    send.textContent = t.send;
    if (typed) messages.push(text);
    if (shown) say("teacher", text);
    status.textContent = t.working;
    scriptedReason = null;
    const from = engine.trace.events.length;
    let reply = null;
    try {
      reply = (await engine.runTurn(text)).text;
    } catch (error) {
      console.warn("這一輪沒有完成", error);
    }
    const { asked, value } = diagnosis(engine.trace.events.slice(from));
    const stopped = scriptedReason && scriptedReason !== "schema_invalid";
    if (reply && !stopped) say("assistant", reply);
    status.textContent = "";
    if (stopped) {
      endWithScripted(scriptedReason);
      if (value?.mode === "agent") add(hypothesisCard(value));
      else showScripted(value || undefined);
    } else if (asked) {
      if (value?.mode === "agent") {
        add(hypothesisCard(value));
      } else {
        // 沒交出可用的假設，或 Worker 已經換成固定規則版本，都要明說。
        notice(t.reasons.schema_invalid);
        showScripted(value || undefined);
      }
    } else if (!reply) {
      if (typed) messages.pop(); // 老師會再送一次，不要記成兩句
      notice(t.failed);
    }
    busy = false;
    send.disabled = false;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (busy) return;
    if (!text) { status.textContent = t.empty; input.focus(); return; }
    input.value = "";
    run(text);
  });
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    form.requestSubmit();
  });

  await engine.loadTop();
  // 一進頁面就知道額度用完時，先說，不讓老師白寫。
  const state = await fetch(`${new URL(manifest.llm_router.base_url).origin}/default/status`).then((r) => r.json()).catch(() => null);
  if (!started && state?.mode === "scripted") {
    endWithScripted(state.reason);
    showScripted();
  }
  root.dataset.ready = "true";
  return {
    engine,
    add,
    async receive(text) {
      while (busy) await turn;
      if (!ended) await run(text, { typed: false, shown: false });
    },
    dispose() {
      unwatch();
      engine.trace.removeEventListener("event", onTrace);
      window.removeEventListener("oew:open-unit", onOpenUnit);
      root.replaceChildren();
    },
  };
}
