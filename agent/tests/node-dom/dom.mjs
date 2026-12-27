// 最小的假 DOM：只夠示範呼叫端的頁面（site.js、chat.js）跑起來。不是瀏覽器，不排版、不跑 CSS。
class Node extends EventTarget {
  constructor(tag) {
    super();
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.parent = null;
    this.dataset = {};
    this.attributes = {};
    this.style = {};
    this.hidden = false;
    this.disabled = false;
    this.value = "";
    this._text = "";
    this.classList = { add: (...names) => { this.className = [this.className, ...names].filter(Boolean).join(" "); } };
  }
  get textContent() { return this._text + this.children.map((c) => (typeof c === "string" ? c : c.textContent)).join(""); }
  set textContent(value) { this._text = String(value ?? ""); this.children = []; }
  get childElementCount() { return this.children.filter((c) => typeof c !== "string").length; }
  get elements() { return this.all().filter((n) => ["INPUT", "BUTTON", "TEXTAREA"].includes(n.tagName)); }
  append(...nodes) { for (const n of nodes) { if (n === "" || n == null) continue; if (typeof n !== "string") { n.remove(); n.parent = this; } this.children.push(n); } }
  replaceChildren(...nodes) { this.children = []; this._text = ""; this.append(...nodes); }
  replaceWith(node) { const p = this.parent; if (!p) return; const i = p.children.indexOf(this); node.remove(); node.parent = p; p.children[i] = node; this.parent = null; }
  remove() { if (this.parent) { this.parent.children = this.parent.children.filter((c) => c !== this); this.parent = null; } }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name] ?? null; }
  scrollIntoView() {}
  focus() {}
  all() { return this.children.flatMap((c) => (typeof c === "string" ? [] : [c, ...c.all()])); }
  find(fn) { return this.all().find(fn) ?? null; }
  requestSubmit() { this.dispatchEvent(new Event("submit", { cancelable: true })); }
  click() { this.dispatchEvent(new Event("click")); }
  showModal() { this.open = true; }
  close(value = "") { this.open = false; this.returnValue = value; this.dispatchEvent(new Event("close")); }
}

/** 建一份假的 document 與 window，放到 globalThis。回傳 document。 */
export function installDom(href) {
  const byId = {};
  const make = (tag, id) => { const n = new Node(tag); if (id) { n.id = id; byId[id] = n; } return n; };
  const body = make("body");
  for (const [tag, id] of [["h1", "title"], ["p", "intro"], ["a", "language"], ["div", "chat"]]) body.append(make(tag, id));
  const document = {
    body,
    documentElement: { lang: "zh-Hant" },
    title: "",
    createElement: (tag) => make(tag),
    querySelector: (selector) => byId[selector.replace(/^#/, "")] ?? null,
  };
  const target = new EventTarget();
  Object.assign(globalThis, {
    document,
    location: new URL(href),
    window: globalThis,
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
    dispatchEvent: target.dispatchEvent.bind(target),
    opened: [],
  });
  globalThis.window.open = (url) => { globalThis.opened.push(url); return { postMessage() {} }; };
  const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) }; };
  globalThis.sessionStorage = store();
  globalThis.localStorage = store();
  return document;
}
