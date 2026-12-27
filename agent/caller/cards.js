// 示範呼叫端的兩張內容卡：帶去 OEW 之前的全文，以及 OEW 交回的摘要。都由程式照原文排出，不經過 AI。
const element = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

const facts = (rows, blank) => element("dl", { className: "oew-facts" }, ...rows.flatMap(([name, value]) => [
  element("dt", { textContent: name }),
  value instanceof Node ? element("dd", {}, value) : element("dd", { className: "oew-text", textContent: value || blank }),
]));

const hypothesisRows = (item, t) => [
  [t.hypothesis, item.text],
  [t.support, item.support],
  [t.counter, item.counter_evidence],
  [t.missing, item.missing],
];

export function startPreview(start, t) {
  if (!start) return element("p", { textContent: t.nothing });
  return element("div", { className: "oew-request oew-start" }, facts([
    [t.difficulty, start.difficulty],
    [t.evidence, start.evidence],
    ...start.hypotheses.flatMap((item) => hypothesisRows(item, t)),
    [t.source, t.modes[start.mode]],
  ], t.blank));
}

export function handbackCard(handback, t) {
  const link = ({ title, url }) => element("a", { href: url, target: "_blank", rel: "noopener", textContent: title });
  const list = element("ul", {}, ...handback.next_training.map((item) => element("li", {}, link(item), item.status === "open" ? "" : ` ${t.comingSoon}`)));
  const [first] = handback.hypotheses;
  const card = element("section", { className: "oew-card oew-handback" },
    element("h3", { textContent: t.title }),
    element("p", { className: "oew-mode", textContent: t.statuses[handback.status] }),
    facts([
      [t.difficulty, handback.difficulty],
      ...handback.hypotheses.map((item) => [t.hypothesis, item.text]),
      [t.source, first.edited ? t.edited : t.modes[handback.mode]],
      [t.microCourse, handback.micro_course?.title ?? ""],
      [t.nextStep, handback.next_step],
      [t.prediction, handback.prediction],
      [t.compareLater, handback.compare_later],
    ], t.blank),
    element("h4", { textContent: t.next }), list,
    element("p", {}, link({ title: t.back, url: handback.return_link })));
  card.setAttribute("aria-label", t.title);
  return card;
}
