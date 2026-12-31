import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { resolve as pathResolve } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { loadCourse } from "../lib/course/load.ts";
import { localizeCourse } from "../lib/course/localize.ts";
import { worksheetOf, type Unit, type WorksheetBlock } from "../lib/course/types.ts";
import type { UnitMark } from "../lib/portfolio/practice.ts";
import { emptyPortfolio, startRecord, type Portfolio } from "../lib/portfolio/record.ts";
import { worksheet as zhWorksheet } from "../messages/zh/worksheet.ts";

type RecordedLink = {
  href: string;
  onClick?: () => void;
};

type Harness = {
  query: string;
  marks: UnitMark[];
  portfolio: Portfolio;
  updateCalls: number;
  links: RecordedLink[];
};

type ResumeCardProps = {
  part: {
    locale: "zh" | "en";
    courseId: string;
    unit: Unit<string>;
    units: Unit<string>[];
    sheetUnitId: string;
    block: WorksheetBlock<string>;
  };
  messages: typeof zhWorksheet.resume;
};

const HARNESS_KEY = "__oewResumeCardTrackHarness";
const globalStore = globalThis as Record<string, Harness | undefined>;

const repoRoot = fileURLToPath(new URL("..", import.meta.url));

function resolveFileCandidate(basePath: string): string | null {
  for (const candidate of [basePath, `${basePath}.ts`, `${basePath}.tsx`]) {
    if (existsSync(candidate)) return pathToFileURL(candidate).href;
  }
  return null;
}

const VIRTUAL_NAV = "virtual:oew-test/next-navigation";
const VIRTUAL_LINK = "virtual:oew-test/next-link";
const VIRTUAL_CSS = "virtual:oew-test/css-module";
const VIRTUAL_MARKS = "virtual:oew-test/use-unit-marks";
const VIRTUAL_PORTFOLIO = "virtual:oew-test/use-portfolio";

const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "next/navigation") return { url: VIRTUAL_NAV, shortCircuit: true };
    if (specifier === "next/link") return { url: VIRTUAL_LINK, shortCircuit: true };
    if (specifier.endsWith(".module.css")) return { url: VIRTUAL_CSS, shortCircuit: true };
    if (specifier.endsWith("/useUnitMarks") || specifier.endsWith("/useUnitMarks.ts")) {
      return { url: VIRTUAL_MARKS, shortCircuit: true };
    }
    if (specifier.endsWith("/usePortfolio") || specifier.endsWith("/usePortfolio.ts")) {
      return { url: VIRTUAL_PORTFOLIO, shortCircuit: true };
    }
    if (specifier.startsWith("@/")) {
      const resolved = resolveFileCandidate(pathResolve(repoRoot, specifier.slice(2)));
      if (resolved) return { url: resolved, shortCircuit: true };
    }
    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentDir = fileURLToPath(new URL(".", context.parentURL));
      const resolved = resolveFileCandidate(pathResolve(parentDir, specifier));
      if (resolved) return { url: resolved, shortCircuit: true };
    }
    if (context.parentURL?.startsWith("virtual:oew-test/")) {
      return nextResolve(specifier, { ...context, parentURL: import.meta.url });
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url === VIRTUAL_NAV) {
      return {
        format: "module",
        shortCircuit: true,
        source: `export function useSearchParams() { return new URLSearchParams(globalThis.${HARNESS_KEY}.query); }`,
      };
    }
    if (url === VIRTUAL_LINK) {
      return {
        format: "module",
        shortCircuit: true,
        source: `
          import { createElement } from "react";
          export default function Link({ href, onClick, children, ...rest }) {
            globalThis.${HARNESS_KEY}.links.push({ href: String(href), onClick });
            return createElement("a", { ...rest, href: String(href), onClick }, children);
          }
        `,
      };
    }
    if (url === VIRTUAL_CSS) {
      return {
        format: "module",
        shortCircuit: true,
        source: "export default new Proxy({}, { get: (_, prop) => String(prop) });",
      };
    }
    if (url === VIRTUAL_MARKS) {
      return {
        format: "module",
        shortCircuit: true,
        source: `export function useUnitMarks() { return globalThis.${HARNESS_KEY}.marks; }`,
      };
    }
    if (url === VIRTUAL_PORTFOLIO) {
      return {
        format: "module",
        shortCircuit: true,
        source: `
          export function usePortfolio() {
            return { portfolio: globalThis.${HARNESS_KEY}.portfolio, ready: true };
          }
          export function updatePortfolio(updater) {
            const h = globalThis.${HARNESS_KEY};
            h.updateCalls += 1;
            h.portfolio = updater(h.portfolio);
          }
        `,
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
      return {
        format: "module",
        shortCircuit: true,
        source: transpiled.outputText,
      };
    }
    return nextLoad(url, context);
  },
});

const resumeCardModule = (await import(
  pathToFileURL(pathResolve(repoRoot, "components/portfolio/ResumeCard.tsx")).href
)) as { ResumeCard: ComponentType<ResumeCardProps> };

after(() => {
  hooks.deregister();
  delete globalStore[HARNESS_KEY];
});

const localizedCourse = localizeCourse(loadCourse("teaching-present-perfect"), "zh");
const sheetUnit = localizedCourse.units.find((unit) => Boolean(worksheetOf(unit)));
assert.ok(sheetUnit, "expected worksheet unit");
const lessonUnits = localizedCourse.units.filter((unit) => !worksheetOf(unit));
const block = worksheetOf(sheetUnit);
assert.ok(block, "expected worksheet block");

const coursePart: ResumeCardProps["part"] = {
  locale: "zh",
  courseId: localizedCourse.id,
  unit: lessonUnits[0],
  units: lessonUnits,
  sheetUnitId: sheetUnit.id,
  block,
};

const finishedMarks: UnitMark[] = lessonUnits.map((unit) => ({
  id: unit.id,
  started: true,
  finished: true,
}));

function renderResumeCard(query: string, portfolio: Portfolio = emptyPortfolio) {
  const harness: Harness = {
    query,
    marks: finishedMarks,
    portfolio,
    updateCalls: 0,
    links: [],
  };
  globalStore[HARNESS_KEY] = harness;
  const html = renderToStaticMarkup(
    createElement(resumeCardModule.ResumeCard, {
      part: coursePart,
      messages: zhWorksheet.resume,
    }),
  );
  return { html, harness };
}

test("ResumeCard keeps valid ?track= on the resume-to-worksheet link and strips invalid values (ACAD-03 F-03)", () => {
  const cases = [
    {
      query: "track=mandarin",
      expectedHref: "/zh/courses/teaching-present-perfect/unit-3?track=mandarin",
    },
    {
      query: "track=core",
      expectedHref: "/zh/courses/teaching-present-perfect/unit-3?track=core",
    },
    {
      query: "track=evil",
      expectedHref: "/zh/courses/teaching-present-perfect/unit-3",
    },
    {
      query: "track=english",
      expectedHref: "/zh/courses/teaching-present-perfect/unit-3",
    },
    {
      query: "",
      expectedHref: "/zh/courses/teaching-present-perfect/unit-3",
    },
  ];

  for (const { query, expectedHref } of cases) {
    const { html, harness } = renderResumeCard(query);
    assert.ok(html.includes("接著寫教案"), `expected label for ${query}`);
    assert.ok(html.includes(`href="${expectedHref}"`), `expected ${expectedHref} in ${html}`);
    assert.ok(!html.includes("track=evil"), `must not leak track=evil for ${query}`);
    assert.equal(harness.links.length, 1);
    assert.equal(harness.links[0].href, expectedHref);
  }
});

test("ResumeCard preserves onClick that restores the draft record as current (ACAD-03 F-03)", () => {
  const withDraft = startRecord(emptyPortfolio, {
    language: "zh",
    difficulty: "學生分不清完成式和過去式",
    sheet: { example: "present-perfect", prefill: {}, answers: { topic: "我的教案" } },
  });
  const draftId = withDraft.current;
  assert.ok(draftId, "expected draft record id");
  const portfolioWithNoCurrent: Portfolio = { ...withDraft, current: null };

  const { html, harness } = renderResumeCard("track=mandarin", portfolioWithNoCurrent);
  assert.ok(html.includes("接著寫教案"));
  assert.ok(html.includes('href="/zh/courses/teaching-present-perfect/unit-3?track=mandarin"'));
  assert.equal(harness.links.length, 1);
  assert.equal(typeof harness.links[0].onClick, "function");
  assert.equal(harness.portfolio.current, null);

  harness.links[0].onClick?.();
  assert.equal(harness.updateCalls, 1);
  assert.equal(harness.portfolio.current, draftId);
});
