// 微課程的對話畫面。OEW 頁面與示範呼叫端共用，底下跑官方參考 runtime 的 Engine（runtime 檔案不改）。
// 官方介面的同意卡只顯示 140 字、只有英文，所以畫面自己做；執行、委派與同意的規則都還是 runtime 的。
import { Engine } from "../runtime/engine.js";
import { ChatMessageType } from "../runtime/kernel.js";
import { RemoteRegistry } from "../runtime/remote.js";
import { DeadlineClock } from "../runtime/runner.js";
import { checkHypotheses, looksLikeRawHypotheses, scriptedHypotheses } from "./hypotheses.js";
import { clearByok, loadByok, saveByok, validateByok } from "./byok.js";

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
    // ST-02：每次呼叫先向 Worker 領一次性短效 token（綁 session 與 Origin）。
    try {
      const issued = await original(`${new URL(router).origin}/default/session`, { headers: { "X-OEW-Session": session } });
      if (issued.ok) headers.set("X-OEW-Session-Token", (await issued.json()).token);
    } catch { /* 領不到就照送，Worker 會拒絕並由 onScripted 明說 */ }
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
 *   interview  示範呼叫端用：同意前只問固定問題，全在這一頁，不連網（票 19）。
 *              { questions: [{ label, ask, field }], compose(answers) => 送出的全文, inviteUrl, peerLabel }
 *              老師在同意卡同意後，才第一次聯絡 OEW 與 Worker，而且只送同意卡上的那段全文。
 *              這個模式不在載入時問 Worker 額度，額度用完要等邀請時才知道。
 * 回傳 { engine, add, receive, dispose }。add 把一張卡放進對話；
 * receive 把別頁交回的資料交給 AI，等手上的這一輪做完才送，額度用完就不送。
 */
export async function mountChat(root, { base, language, strings: t, unitUrl, openUnit, actionDetails, initialText = "", onChosen, onScripted, interview }) {
  const log = element("div", { className: "oew-log", role: "log" });
  const status = element("p", { className: "oew-status" });
  status.setAttribute("role", "status");
  const input = element("textarea", { id: "oew-input", rows: 4, autocomplete: "off", placeholder: t.placeholder });
  input.dataset.agentCheck = "input";
  input.value = initialText;
  const send = element("button", { type: "submit", textContent: t.sendFirst });
  send.dataset.agentCheck = "send";
  const label = element("label", { htmlFor: "oew-input", textContent: t.label });
  // 固定問題可以不答：記成「不知道」，不追問。
  const skip = element("button", { type: "button", className: "oew-quiet", textContent: t.skip ?? "", hidden: true });
  skip.dataset.agentCheck = "skip";
  const form = element("form", { className: "oew-form" },
    label, input,
    element("p", { className: "oew-note", id: "oew-disclosure", textContent: t.disclosure }),
    interview ? element("div", { className: "oew-actions" }, send, skip) : send);
  input.setAttribute("aria-describedby", "oew-disclosure");
  root.classList.add("oew-chat");
  root.replaceChildren(log, status, form);

  const manifest = await (await fetch(`${base}/agent-manifest.json`)).json();
  let busy = false;
  let turn = Promise.resolve(); // 最近一輪
  let started = false;
  let settling = false; // 老師選定假設後的那一輪：不顯示載入文字
  let invited = false; // 這段對話已經成功邀請過 OEW
  let scriptedReason = null; // 這一輪 Worker 回報的原因
  const messages = []; // 老師自己打的話，不含選假設時程式代寫的那一句
  let ended = false; // 額度或模型的問題：之後不再送給 AI

  const add = (node) => { log.append(node); node.scrollIntoView({ block: "nearest" }); return node; };
  const say = (who, text, name = who === "teacher" ? t.you : t.assistant) => add(element("div", { className: `oew-message oew-${who}` },
    element("p", { className: "oew-who", textContent: name }),
    element("p", { className: "oew-text", textContent: text })));
  const notice = (text) => add(element("p", { className: "oew-notice", textContent: text }));

  const unwatch = watchDefaultMode(manifest.llm_router.base_url, (reason) => { scriptedReason ||= reason || "model_unavailable"; });
  // OPT-06 BYOK：老師自備金鑰時，金鑰只存這個分頁、只送老師自己填的 provider，
  // 永不送本站伺服器或預設 Worker（validateByok 擋本站與預設 router 網域）。
  // 沒設定時維持預設模式：不收金鑰、用本站額度。
  const byokContext = { siteOrigin: location.origin, defaultRouter: manifest.llm_router.base_url };
  let byok = interview ? null : loadByok(sessionStorage, byokContext);
  const engine = new Engine({
    originUrl: base,
    sandboxWorkerUrl: new URL("../runtime/sandbox-worker.js", import.meta.url).href,
    byokKey: byok?.key || "",
    routerOverride: byok?.router || "",
    modelOverride: byok?.model || "",
  });
  if (!interview && t.byok) {
    const details = element("details", { className: "oew-byok" });
    const summary = element("summary", { textContent: byok ? t.byok.active : t.byok.title });
    const note = element("p", { className: "oew-note", textContent: t.byok.note });
    const routerInput = element("input", { type: "url", autocomplete: "off", placeholder: "https://api.openai.com/v1", value: byok?.router || "" });
    const modelInput = element("input", { type: "text", autocomplete: "off", placeholder: t.byok.modelPlaceholder, value: byok?.model || "" });
    const keyInput = element("input", { type: "password", autocomplete: "off", placeholder: t.byok.keyPlaceholder });
    const save = element("button", { type: "button", textContent: t.byok.save });
    const clear = element("button", { type: "button", className: "oew-quiet", textContent: t.byok.clear, hidden: !byok });
    const byokStatus = element("p", { className: "oew-note" });
    byokStatus.setAttribute("role", "status");
    const field = (labelText, inputEl) => element("label", {}, labelText, inputEl);
    save.addEventListener("click", () => {
      const checked = validateByok(
        { key: keyInput.value || byok?.key || "", router: routerInput.value, model: modelInput.value },
        byokContext,
      );
      if (!checked.ok) { byokStatus.textContent = t.byok.errors[checked.reason] || t.byok.errors["router-invalid"]; return; }
      byok = checked.value;
      saveByok(sessionStorage, byok);
      engine.byokKey = byok.key;
      engine.routerOverride = byok.router;
      engine.modelOverride = byok.model;
      keyInput.value = "";
      clear.hidden = false;
      summary.textContent = t.byok.active;
      byokStatus.textContent = t.byok.saved;
    });
    clear.addEventListener("click", () => {
      byok = null;
      clearByok(sessionStorage);
      engine.byokKey = "";
      engine.routerOverride = "";
      engine.modelOverride = "";
      keyInput.value = "";
      clear.hidden = true;
      summary.textContent = t.byok.title;
      byokStatus.textContent = t.byok.cleared;
    });
    details.append(summary, note,
      field(t.byok.router, routerInput), field(t.byok.model, modelInput), field(t.byok.key, keyInput),
      element("div", { className: "oew-actions" }, save, clear), byokStatus);
    form.append(details);
  }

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
        info.note ? element("p", { className: "oew-note", textContent: info.note }) : "",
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
    if (settling || event.phase !== "start" || event.kind !== "agent" || !t.agents[event.agent]) return;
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
    const mode = element("p", { className: "oew-mode", textContent: scripted ? t.modeScripted : t.modeAgent });
    const card = element("form", { className: "oew-card" },
      element("h3", { textContent: t.hypothesesTitle }),
      mode,
      ...options,
      element("label", { htmlFor: edit.id, textContent: t.edit }), edit, choose, problem);
    card.addEventListener("submit", (event) => {
      event.preventDefault();
      if (busy) return;
      const picked = edit.value.trim();
      if (!picked) { problem.textContent = t.chooseFirst; edit.focus(); return; }
      // 選定後選項、改寫框和按鈕都不能再用：收掉，只留來源標示與選定的那一句。
      for (const node of [...card.children]) if (node !== mode && node !== problem) node.remove();
      problem.textContent = t.chosen;
      problem.tabIndex = -1;
      card.append(element("p", { className: "oew-text oew-picked", textContent: picked }));
      problem.focus({ preventScroll: true }); // 按鈕不見了，焦點不要掉回整頁
      onChosen?.({ messages: [...messages], picked: chosen, text: picked, mode: result.mode });
      if (ended) onOpenUnit({ detail: { url: unitUrl } }); // 沒有 AI 可用，由老師自己打開
      else run(t.pickMessage.replace("{text}", () => picked), { typed: false, quiet: true });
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

  let directiveSent = false;
  async function runTurn(text, { typed = true, shown = true, quiet = false } = {}) {
    busy = true;
    settling = quiet;
    // 這一輪還不能送出，輸入框先收起；做完再放回來，老師可以接著問。
    const reopen = quiet && !form.hidden;
    if (reopen) form.hidden = true;
    started = true;
    // 第一句帶上語言指令（只送給模型，畫面仍顯示老師原文），英文頁的 AI 內容才不會變中文。
    const engineText = directiveSent ? text
      : `${language === "en" ? "Language: English. Please reply in English only, including every hypothesis field." : "請用台灣繁體中文回覆，稱呼用「您」。"}\n${text}`;
    directiveSent = true;
    send.disabled = true;
    send.textContent = t.send;
    if (typed) messages.push(text);
    if (shown) say("teacher", text);
    status.textContent = quiet ? "" : t.working;
    scriptedReason = null;
    const from = engine.trace.events.length;
    let reply = null;
    try {
      reply = (await engine.runTurn(engineText)).text;
    } catch (error) {
      console.warn("這一輪沒有完成", error);
    }
    if (reopen) form.hidden = false; // 額度用完時 settle 會再收起
    settle(engine.trace.events.slice(from), reply, { typed });
    settling = false;
    busy = false;
    send.disabled = false;
  }

  /** 一輪做完後：顯示回覆、假設卡，或改用固定規則版本。 */
  function settle(events, reply, { typed = false, name } = {}) {
    const { asked, value } = diagnosis(events);
    const stopped = scriptedReason && scriptedReason !== "schema_invalid";
    // 格式失敗或回覆夾帶原始假設 JSON：不顯示原始內容，下面乾淨降級固定規則並明說。
    const rawJson = scriptedReason === "schema_invalid" || looksLikeRawHypotheses(reply);
    if (reply && !stopped && !rawJson) say("assistant", reply, name);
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
    } else if (rawJson) {
      notice(t.reasons.schema_invalid);
      showScripted();
    } else if (!reply) {
      if (typed) messages.pop(); // 老師會再送一次，不要記成兩句
      notice(t.failed);
    }
  }

  // --- 示範呼叫端：同意前只問固定問題，不連網 ---
  const answers = []; // 老師的回答，順序同 interview.questions；第一個是困難
  const ask = () => {
    const question = interview.questions[answers.length];
    label.textContent = question.label;
    send.textContent = t.next;
    skip.hidden = answers.length === 0; // 困難一定要寫
    if (answers.length) say("assistant", question.ask, t.fixed);
  };

  function interviewStep(text) {
    say("teacher", text);
    answers.push(text);
    if (answers.length < interview.questions.length) { ask(); return; }
    form.hidden = true;
    confirmInvite();
  }

  /** 照固定格式排出全文，在同意卡給老師看；同意了才第一次聯絡 OEW。 */
  async function confirmInvite() {
    const requestText = interview.compose(answers);
    const decision = await engine.onConsent({
      kind: "network", peerLabel: interview.peerLabel, peerOrigin: new URL(interview.inviteUrl).host, requestText, note: t.composedNote,
    });
    if (decision !== "allow") {
      // 沒有送出：老師寫的字還在畫面上，可以重新回答。
      answers.length = 0;
      form.hidden = false;
      ask();
      status.textContent = "";
      input.focus();
      return;
    }
    messages.push(answers[0], ...interview.questions.slice(1).map((q, i) => `${q.field}${t.colon}${answers[i + 1]}`));
    busy = true;
    started = true;
    status.textContent = quiet ? "" : t.working;
    scriptedReason = null;
    const from = engine.trace.events.length;
    let reply = null;
    try {
      reply = await inviteOnce(requestText);
    } catch (error) {
      console.warn("邀請沒有完成", error);
      scriptedReason ||= "model_unavailable";
    }
    settle(engine.trace.events.slice(from), reply, { name: t.oew });
    busy = false;
  }

  /**
   * 邀請 OEW 一次：只把同意卡上的全文交給 OEW 的成長夥伴，不經過呼叫端自己的 AI，
   * 所以送出的內容和老師看到的一字不差。用 runtime 自己的載入與執行（resolveRemote、Session.invoke）。
   */
  async function inviteOnce(text) {
    const composition = { remoteCalls: 0, peerCalls: new Map(), maxRemoteCalls: 1, maxCallsPerPeer: 1, agentCalls: 0, maxAgentCalls: 24, deadline: Date.now() + 90_000 };
    composition.clock = new DeadlineClock(composition);
    const span = engine.trace.start("run", { origin: new URL(base).host, input: "invite" });
    try {
      const chain = [RemoteRegistry.keyOf(engine.top.base, engine.top.network.name)];
      const session = await engine.resolveRemote(interview.inviteUrl, chain, span, engine.top.manifest, engine.top.base);
      const { result } = await session.invoke({
        user_message: { type: ChatMessageType.HUMAN, text },
        sly_data: {},
        chat_filter: { chat_filter_type: "MINIMAL" },
      }, { parentSpan: span, chain, composition });
      engine.trace.end(span, { answerPreview: result.text.slice(0, 300) });
      return result.text;
    } catch (error) {
      engine.trace.fail(span, error);
      throw error;
    } finally {
      composition.clock.end();
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (busy) return;
    if (!text) { status.textContent = t.empty; input.focus(); return; }
    input.value = "";
    status.textContent = "";
    if (interview) interviewStep(text);
    // OPT-01：微課程第一句直接送模型，由 AI 追問證據（agent 指示仍是先追問證據再給假設）。
    else run(text);
  });
  skip.addEventListener("click", () => { input.value = ""; status.textContent = ""; interviewStep(t.unknown); });
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    form.requestSubmit();
  });

  await engine.loadTop(); // 只讀這一頁自己網域的檔案
  if (interview) ask();
  // 一進頁面就知道額度用完時，先說，不讓老師白寫。示範呼叫端同意前不能問 Worker，所以不問。
  const state = interview || byok ? null : await fetch(`${new URL(manifest.llm_router.base_url).origin}/default/status`).then((r) => r.json()).catch(() => null);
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
