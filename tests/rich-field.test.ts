import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { resolve as pathResolve } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

type UpdatePayload = {
  editor: FakeEditor;
  transaction: { docChanged: boolean };
};

type EditorOptions = {
  content: string;
  editable: boolean;
  onUpdate: (payload: UpdatePayload) => void;
};

type SetEditableCall = {
  editable: boolean;
  emitUpdate: boolean | undefined;
};

type SetContentCall = {
  html: string;
  emitUpdate: boolean | undefined;
};

type FakeEditor = {
  isFocused: boolean;
  getText: (opts?: { blockSeparator?: string }) => string;
  isActive: () => boolean;
  setEditable: (editable: boolean, emitUpdate?: boolean) => void;
  commands: {
    setContent: (html: string, opts?: { emitUpdate?: boolean }) => void;
  };
  chain: () => {
    focus: () => {
      toggleBold: () => { run: () => void };
      toggleBulletList: () => { run: () => void };
    };
  };
};

type Harness = {
  text: string;
  effects: Array<() => void>;
  latestOptions: EditorOptions | null;
  setEditableCalls: SetEditableCall[];
  setContentCalls: SetContentCall[];
  editor: FakeEditor;
};

type RichFieldProps = {
  id: string;
  value: string;
  readOnly: boolean;
  describedBy: string;
  labelledBy: string;
  labels: { bold: string; list: string };
  onChange: (value: string) => void;
};

const HARNESS_KEY = "__oewRichFieldTestHarness";
const globalStore = globalThis as Record<string, Harness | undefined>;
const repoRoot = fileURLToPath(new URL("..", import.meta.url));

function htmlToPlainText(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>\s*<p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function createHarness(initialText: string): Harness {
  const harness: Harness = {
    text: initialText,
    effects: [],
    latestOptions: null,
    setEditableCalls: [],
    setContentCalls: [],
    editor: null as unknown as FakeEditor,
  };
  const editor: FakeEditor = {
    isFocused: false,
    getText: () => harness.text,
    isActive: () => false,
    setEditable(editable, emitUpdate) {
      harness.setEditableCalls.push({ editable, emitUpdate });
      // Mirror @tiptap/core: default emitUpdate is true and fires onUpdate with docChanged=false.
      if (emitUpdate !== false) {
        harness.latestOptions?.onUpdate({ editor, transaction: { docChanged: false } });
      }
    },
    commands: {
      setContent(html, opts) {
        harness.setContentCalls.push({ html, emitUpdate: opts?.emitUpdate });
        harness.text = htmlToPlainText(html);
        if (opts?.emitUpdate !== false) {
          harness.latestOptions?.onUpdate({ editor, transaction: { docChanged: true } });
        }
      },
    },
    chain: () => ({
      focus: () => ({
        toggleBold: () => ({ run: () => undefined }),
        toggleBulletList: () => ({ run: () => undefined }),
      }),
    }),
  };
  harness.editor = editor;
  return harness;
}

const VIRTUAL_REACT = "virtual:oew-richfield/react";
const VIRTUAL_TIPTAP = "virtual:oew-richfield/tiptap-react";
const VIRTUAL_STARTER = "virtual:oew-richfield/starter-kit";
const VIRTUAL_CSS = "virtual:oew-richfield/css-module";

const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (
      specifier === "react" &&
      context.parentURL?.endsWith("/components/worksheet/RichField.tsx")
    ) {
      return { url: VIRTUAL_REACT, shortCircuit: true };
    }
    if (specifier === "@tiptap/react") return { url: VIRTUAL_TIPTAP, shortCircuit: true };
    if (specifier === "@tiptap/starter-kit") return { url: VIRTUAL_STARTER, shortCircuit: true };
    if (specifier.endsWith(".module.css")) return { url: VIRTUAL_CSS, shortCircuit: true };
    if (context.parentURL?.startsWith("virtual:oew-richfield/")) {
      return nextResolve(specifier, { ...context, parentURL: import.meta.url });
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url === VIRTUAL_REACT) {
      return {
        format: "module",
        shortCircuit: true,
        source: `
          export * from "react";
          export function useEffect(fn) {
            globalThis.${HARNESS_KEY}.effects.push(fn);
          }
        `,
      };
    }
    if (url === VIRTUAL_TIPTAP) {
      return {
        format: "module",
        shortCircuit: true,
        source: `
          import { createElement } from "react";
          export function useEditor(options) {
            const h = globalThis.${HARNESS_KEY};
            h.latestOptions = options;
            return h.editor;
          }
          export function EditorContent() {
            return createElement("div", { "data-editor": "true" });
          }
        `,
      };
    }
    if (url === VIRTUAL_STARTER) {
      return { format: "module", shortCircuit: true, source: "export default {};" };
    }
    if (url === VIRTUAL_CSS) {
      return {
        format: "module",
        shortCircuit: true,
        source: "export default new Proxy({}, { get: (_, prop) => String(prop) });",
      };
    }
    if (url.startsWith("file:") && url.endsWith(".tsx")) {
      const source = readFileSync(fileURLToPath(url), "utf8");
      const transpiled = ts.transpileModule(source, {
        fileName: fileURLToPath(url),
        compilerOptions: {
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2022,
          jsx: ts.JsxEmit.ReactJSX,
        },
      });
      return { format: "module", shortCircuit: true, source: transpiled.outputText };
    }
    return nextLoad(url, context);
  },
});

const richFieldModule = (await import(
  pathToFileURL(pathResolve(repoRoot, "components/worksheet/RichField.tsx")).href
)) as { RichField: ComponentType<RichFieldProps> };

after(() => {
  hooks.deregister();
  delete globalStore[HARNESS_KEY];
});

const PRESENT_PERFECT_ACTIVITIES =
  "1. 讀一封近況信，圈出說經驗的句子。\n2. 兩人一組，看句型卡輪流問答。";
const TAKE_COST_ACTIVITIES =
  "1. 把例句依主詞分成兩堆：人，還有事物或 it。\n2. 看句型卡說昨天花的時間和錢。";

function renderAndFlush(harness: Harness, props: RichFieldProps) {
  globalStore[HARNESS_KEY] = harness;
  harness.effects = [];
  renderToStaticMarkup(createElement(richFieldModule.RichField, props));
  for (const effect of harness.effects) {
    effect();
  }
}

test("RichField mount calls setEditable(true, false) and never fires onChange on untouched load (X-01)", () => {
  const harness = createHarness(PRESENT_PERFECT_ACTIVITIES);
  const calls: string[] = [];
  renderAndFlush(harness, {
    id: "field-activities",
    value: PRESENT_PERFECT_ACTIVITIES,
    readOnly: false,
    describedBy: "hint-activities",
    labelledBy: "label-activities",
    labels: { bold: "粗體", list: "項目清單" },
    onChange: (next) => calls.push(next),
  });

  assert.deepEqual(harness.setEditableCalls, [{ editable: true, emitUpdate: false }]);
  assert.deepEqual(calls, []);
});

test("RichField ignores non-doc transactions and unchanged plain text updates (X-01)", () => {
  const harness = createHarness(PRESENT_PERFECT_ACTIVITIES);
  const calls: string[] = [];
  renderAndFlush(harness, {
    id: "field-activities",
    value: PRESENT_PERFECT_ACTIVITIES,
    readOnly: false,
    describedBy: "hint-activities",
    labelledBy: "label-activities",
    labels: { bold: "粗體", list: "項目清單" },
    onChange: (next) => calls.push(next),
  });

  harness.text = "1. 修改過但 docChanged 為 false";
  harness.latestOptions?.onUpdate({
    editor: harness.editor,
    transaction: { docChanged: false },
  });
  assert.deepEqual(calls, []);

  harness.text = PRESENT_PERFECT_ACTIVITIES;
  harness.latestOptions?.onUpdate({
    editor: harness.editor,
    transaction: { docChanged: true },
  });
  assert.deepEqual(calls, []);
});

test("RichField ignores updates while readOnly (X-01)", () => {
  const harness = createHarness(PRESENT_PERFECT_ACTIVITIES);
  const calls: string[] = [];
  renderAndFlush(harness, {
    id: "field-activities",
    value: PRESENT_PERFECT_ACTIVITIES,
    readOnly: true,
    describedBy: "hint-activities",
    labelledBy: "label-activities",
    labels: { bold: "粗體", list: "項目清單" },
    onChange: (next) => calls.push(next),
  });

  assert.deepEqual(harness.setEditableCalls, [{ editable: false, emitUpdate: false }]);
  harness.text = "1. 鎖定後不該觸發";
  harness.latestOptions?.onUpdate({
    editor: harness.editor,
    transaction: { docChanged: true },
  });
  assert.deepEqual(calls, []);
});

test("RichField syncs external example switches silently without calling onChange (X-01)", () => {
  const harness = createHarness(PRESENT_PERFECT_ACTIVITIES);
  const calls: string[] = [];
  const baseProps = {
    id: "field-activities",
    readOnly: false,
    describedBy: "hint-activities",
    labelledBy: "label-activities",
    labels: { bold: "粗體", list: "項目清單" },
    onChange: (next: string) => calls.push(next),
  };

  renderAndFlush(harness, { ...baseProps, value: PRESENT_PERFECT_ACTIVITIES });
  renderAndFlush(harness, { ...baseProps, value: TAKE_COST_ACTIVITIES });
  assert.equal(harness.text, TAKE_COST_ACTIVITIES);

  renderAndFlush(harness, { ...baseProps, value: "" });
  assert.equal(harness.text, "");

  assert.equal(harness.setContentCalls.length, 2);
  assert.ok(harness.setContentCalls.every((call) => call.emitUpdate === false));
  assert.deepEqual(calls, []);
});

test("RichField forwards genuine teacher edits once (X-01)", () => {
  const harness = createHarness(PRESENT_PERFECT_ACTIVITIES);
  const calls: string[] = [];
  renderAndFlush(harness, {
    id: "field-activities",
    value: PRESENT_PERFECT_ACTIVITIES,
    readOnly: false,
    describedBy: "hint-activities",
    labelledBy: "label-activities",
    labels: { bold: "粗體", list: "項目清單" },
    onChange: (next) => calls.push(next),
  });

  const edited = "1. 老師自訂活動\n2. 小組實作";
  harness.text = edited;
  harness.latestOptions?.onUpdate({
    editor: harness.editor,
    transaction: { docChanged: true },
  });
  assert.deepEqual(calls, [edited]);
});
