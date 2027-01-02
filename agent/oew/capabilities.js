// OPT-07 代理抽象化：評量品質審查、素材轉任務、作答診斷、反思引導、內容調整。
// 原則：只宣告做得出來的、未建不宣告。每項能力都是確定性規則實作，
// 不呼叫模型、不呼叫外部服務；結果是提醒與草稿，不是評分或診斷結論。
// 唯一保留的對外呼叫是 Open Docent 的 suggest_exhibition，本檔不新增任何對外呼叫。

const text = (v) => (typeof v === "string" ? v.trim() : "");
const list = (v) => (Array.isArray(v) ? v.map(text).filter(Boolean) : text(v) ? [text(v)] : []);
const en = (locale) => locale === "en";
const pick = (locale, zh, english) => (en(locale) ? english : zh);

const vague = /了解|理解|知道|明白|認識|熟悉|掌握|學會|懂得|體會|欣賞|感受|\b(?:understand|know|learn|grasp|master|appreciate|be (?:familiar|aware))/i;
const produce = /寫|說|造句|對話|發表|作文|討論|介紹|描述|演出|設計|朗讀|複述|改寫|續寫|仿寫|翻譯|辯論|創作|報告|比對|考證|詮釋|論證|引用|推導|證明|計算|列式|解題|求解|作圖|繪圖|估算|驗證|實驗|測量|分析|比較|歸納|演繹|\b(?:writ(?:e|es|ing)|say|speak(?:ing)?|tell|describe|discuss|explain|present(?:ation)?|perform|essay|dialogue|role[- ]?play|design|retell|rewrite|translate|debate|argue|justify|cite|interpret|compare|derive|prove|calculate|solve|graph|measure|experiment|analy[sz]e|evaluate)\b/i;
const recogniseOnly = /選擇題|四選一|三選一|二選一|是非題|配合題|配對|連連看|勾選|選出|圈出|填空|克漏字|判斷對錯|\b(?:multiple[- ]choice|true[- /]*(?:or )?false|matching|gap[- ]?fill|fill[- ]in|cloze|circle|tick|underline)\b/i;
const measurable = /[\d０-９%％]|百分之|至少|最多|不超過|正確率|作答率|\b(?:at least|at most|percent|accuracy|rate)\b/i;
const reasoning = /因為|所以|證據|理由|根據|例如|比如|因此|\b(?:because|therefore|evidence|reason|for example|so that)\b/i;

/** 評量品質審查：檢查目標、任務與評量規準是否對齊。只回提醒，不打分數。 */
export function reviewAssessmentQuality(input = {}) {
  const locale = input.locale;
  const goal = text(input.goal);
  const task = text(input.task);
  const criteria = list(input.criteria);
  const findings = [];
  const add = (id, zh, english) => findings.push({ id, message: pick(locale, zh, english) });

  if (!goal) add("goal-missing", "還沒有寫學習目標，無法檢查評量是否對準目標。", "No learning goal yet, so alignment cannot be checked.");
  else if (vague.test(goal) && !produce.test(goal))
    add("goal-vague", "目標用了「了解／理解」這類看不見的動詞；改寫成學生做得出來的事，評量才有東西可看。", "The goal uses an invisible verb such as “understand”; rewrite it as something students visibly do.");
  if (!task) add("task-missing", "還沒有寫評量任務。", "No assessment task yet.");
  else {
    if (recogniseOnly.test(task) && !produce.test(task))
      add("task-recognition-only", "任務只讓學生選出或填入現成答案，看不到學生自己產出；考慮加一小段自己寫或說的部分。", "The task only asks students to recognise or fill in answers; consider adding a small part students produce themselves.");
    if (goal && produce.test(goal) && !produce.test(task))
      add("goal-task-mismatch", "目標要學生自己產出，但任務裡看不到產出動作，兩邊可能沒有對準。", "The goal asks students to produce something, but the task shows no production step; they may not align.");
  }
  if (criteria.length === 0) add("criteria-missing", "還沒有評量規準，老師和學生都不知道怎樣算做到。", "No criteria yet, so nobody knows what counts as meeting the goal.");
  else {
    if (criteria.length === 1) add("criteria-single", "只有一條規準，可能只看得到單一面向；考慮補上過程或理由的規準。", "Only one criterion; consider adding one for process or reasoning.");
    if (!criteria.some((c) => measurable.test(c)))
      add("criteria-not-measurable", "規準裡沒有可數的標準（例如至少幾句、正確率多少），判讀時容易各說各話。", "No countable standard in the criteria (such as a minimum length or accuracy), so judgements may drift.");
  }
  return {
    ok: true,
    capability: "assessment_quality_review",
    findings,
    summary: findings.length
      ? pick(locale, `有 ${findings.length} 個提醒，先處理最影響判讀的一項就好。`, `${findings.length} reminder(s); start with the one that most affects judgement.`)
      : pick(locale, "目標、任務與規準看起來對得上；這是規則檢查，不是品質保證，仍請您親自看過。", "Goal, task and criteria look aligned; this is a rule check, not a quality guarantee — please still read it yourself."),
    limits: pick(locale, "規則只看文字線索，看不懂意思，可能誤判；不打分數、不代替您的判斷。", "Rules only read textual cues, not meaning, and can be wrong; no score, and no substitute for your judgement."),
  };
}

/** 素材轉任務：把老師給的素材整理成任務草稿。只用素材原文，不捏造內容。 */
export function materialToTask(input = {}) {
  const locale = input.locale;
  const material = text(input.material);
  const goal = text(input.goal);
  if (!material)
    return { ok: false, capability: "material_to_task", reason: pick(locale, "還沒有素材，先貼上素材原文再轉任務。", "No material yet; paste the source material first.") };
  const excerpt = material.replace(/\s+/g, " ").slice(0, 200);
  const sentences = material.split(/(?<=[。！？.!?])\s*/).map(text).filter(Boolean);
  return {
    ok: true,
    capability: "material_to_task",
    draft: {
      goal: goal || pick(locale, "（待您填：這份素材要學生學會什麼）", "(To fill in: what should students learn from this material?)"),
      materialExcerpt: excerpt,
      prompt: pick(
        locale,
        "讀完這份素材後，用自己的話寫出重點，並引用素材裡的一句話支持您的說法。",
        "After reading this material, write the main point in your own words and cite one sentence from the material to support it.",
      ),
      steps: [
        pick(locale, "先圈出素材裡最重要的三個詞或句子。", "First, mark the three most important words or sentences in the material."),
        pick(locale, "用自己的話寫重點，不照抄原文。", "Write the main point in your own words, without copying."),
        pick(locale, "引用一句原文，說明它為什麼支持您的重點。", "Cite one sentence and explain how it supports your main point."),
      ],
      criteria: [
        pick(locale, "重點用自己的話寫，不是照抄。", "The main point is in the student's own words, not copied."),
        pick(locale, "有引用素材原文並說明理由。", "A sentence from the material is cited with a reason."),
      ],
      sourceNote: pick(
        locale,
        `草稿只根據您貼上的素材（共 ${sentences.length} 句）整理，沒有加入素材以外的內容；請您檢查素材來源與授權後再使用。`,
        `This draft is built only from the material you pasted (${sentences.length} sentence(s)); nothing outside it was added. Please check its source and licence before use.`,
      ),
    },
    limits: pick(locale, "這是固定模板草稿，不是依素材內容生成的題目；難度與適切性請您判斷。", "This is a fixed-template draft, not questions generated from the content; please judge difficulty and fit yourself."),
  };
}

/** 作答診斷：只描述作答看得到的現象與下一步查證，不替學生下結論。 */
export function diagnoseAnswer(input = {}) {
  const locale = input.locale;
  const answer = text(input.answer);
  const expected = list(input.expectedPoints);
  const observations = [];
  const add = (id, zh, english) => observations.push({ id, message: pick(locale, zh, english) });

  if (!answer) {
    add("answer-blank", "作答是空白的；先確認是看不懂題目、時間不夠，還是不知道從哪裡開始。", "The answer is blank; first check whether the question was unclear, time ran out, or the student did not know where to start.");
  } else {
    if (answer.replace(/\s/g, "").length < 10)
      add("answer-very-short", "作答很短，看不到思考過程；請學生口頭補說一句理由，再判斷是概念問題還是表達問題。", "The answer is very short and shows no reasoning; ask the student to say one reason aloud before judging whether it is a concept or expression issue.");
    if (!reasoning.test(answer))
      add("no-reasoning-shown", "作答沒有寫出理由或證據（例如「因為……」）；加問一句「你怎麼知道」可以分辨是猜對還是真的懂。", "No reason or evidence is shown (such as “because…”); asking “how do you know?” separates guessing from understanding.");
    for (const point of expected) {
      const keywords = point.split(/[\s、，,；;]+/).map(text).filter((w) => w.length >= 2);
      if (keywords.length && !keywords.some((w) => answer.includes(w)))
        add("expected-point-missing", `作答裡看不到預期要點「${point}」的線索；先追問，不要直接判定沒學會。`, `No trace of the expected point “${point}” in the answer; follow up before concluding it was not learned.`);
    }
    if (!observations.length)
      add("no-obvious-gap", "作答有內容也看得到理由；下一步可以換一個新情境，看學生能不能自己用出來。", "The answer has content and visible reasoning; next, try a new situation to see whether the student can use it independently.");
  }
  return {
    ok: true,
    capability: "answer_diagnosis",
    observations,
    limits: pick(locale, "這只描述一份作答看得到的現象，不是對學生的診斷；原因要靠追問與更多證據確認。", "This only describes what one answer shows; it is not a diagnosis of the student. Causes need follow-up questions and more evidence."),
  };
}

/** 反思引導：把課前預測、課堂觀察與證據並排，給對照問題。不判定成敗、不下結論。 */
export function guideReflection(input = {}) {
  const locale = input.locale;
  const prediction = text(input.prediction);
  const observation = text(input.observation);
  const evidence = list(input.evidence);
  const gaps = [];
  const add = (id, zh, english) => gaps.push({ id, message: pick(locale, zh, english) });
  if (!prediction) add("prediction-missing", "還沒有課前預測；先寫下您原本預期會看到什麼，反思才有對照點。", "No prediction yet; write what you expected to see first, so reflection has something to compare against.");
  if (!observation) add("observation-missing", "還沒有課堂觀察；先記下實際發生了什麼，盡量寫學生做了或說了什麼。", "No observation yet; note what actually happened, ideally what students did or said.");
  if (!evidence.length) add("evidence-missing", "還沒有證據（例如幾位學生做到、作品或作答片段）；沒有證據時先不要下結論。", "No evidence yet (such as how many students managed it, or a piece of work); hold off concluding without it.");
  const prompts = [
    pick(locale, "預測和觀察哪裡一樣、哪裡不一樣？不一樣的地方最值得先看。", "Where do prediction and observation match, and where do they differ? Start with the difference."),
    pick(locale, "證據支持哪一個說法？有沒有證據和您的第一印象相反？", "Which reading does the evidence support? Is any evidence against your first impression?"),
    pick(locale, "下一堂只改一小步的話，您會改什麼？改完要看什麼證據才知道有沒有用？", "If you change one small step next lesson, what will it be, and what evidence will tell you whether it helped?"),
  ];
  return {
    ok: true,
    capability: "reflection_guide",
    comparison: { prediction: prediction || null, observation: observation || null, evidence },
    gaps,
    prompts,
    limits: pick(locale, "這是固定對照問題，不是對這堂課的評斷；成敗與原因由您依證據判斷。", "These are fixed comparison prompts, not a verdict on the lesson; judge success and causes from the evidence yourself."),
  };
}

/** 內容調整：依原文與目標讀者給改寫檢查清單與缺漏提醒。只用原文，不生成改寫稿。 */
export function adaptContent(input = {}) {
  const locale = input.locale;
  const material = text(input.material);
  const audience = text(input.audience);
  if (!material)
    return { ok: false, capability: "adapt_content", reason: pick(locale, "還沒有原文，先貼上要調整的內容原文。", "No source text yet; paste the original content first.") };
  const findings = [];
  const add = (id, zh, english) => findings.push({ id, message: pick(locale, zh, english) });
  if (!audience) add("audience-missing", "還沒有寫目標讀者（例如幾年級、程度如何）；沒有讀者就無法判斷要簡化到什麼程度。", "No target audience yet (such as grade or level); without readers, the right level of simplification cannot be judged.");
  const sentences = material.split(/(?<=[。！？.!?])\s*/).map(text).filter(Boolean);
  const long = sentences.filter((s) => (en(locale) ? s.split(/\s+/).length > 25 : s.replace(/\s/g, "").length > 60));
  if (long.length) add("sentences-long", `有 ${long.length} 句偏長，改寫時先拆成短句，一句只講一件事。`, `${long.length} sentence(s) are long; split them so each sentence carries one idea.`);
  if (!/[（(][^）)]+[）)]/.test(material) && material.replace(/\s/g, "").length > 120)
    add("terms-unexplained", "原文較長但看不到括號解釋；專有名詞第一次出現時，請在旁邊加一句白話說明。", "The text is long with no parenthetical explanations; add a plain-language gloss where each term first appears.");
  return {
    ok: true,
    capability: "adapt_content",
    audience: audience || null,
    excerpt: material.replace(/\s+/g, " ").slice(0, 200),
    findings,
    checklist: [
      pick(locale, "保留原文的事實與數字，只改說法，不增刪內容。", "Keep the facts and numbers; change only the wording, adding and removing nothing."),
      pick(locale, "長句拆短，一句一件事；專有名詞第一次出現加白話解釋。", "Split long sentences, one idea each; gloss each term where it first appears."),
      pick(locale, "改完唸出聲一次，卡住的地方就是學生會卡住的地方。", "Read the rewrite aloud once; where you stumble is where students will."),
      pick(locale, "請檢查原文來源與授權後再使用。", "Check the source and licence before use."),
    ],
    limits: pick(locale, "這是固定檢查清單，不是改寫好的稿子；程度是否適合您的學生，請您判斷。", "This is a fixed checklist, not a finished rewrite; please judge whether the level fits your students."),
  };
}

/** 情境練習：依情境、角色與目標句型組固定練習流程與觀察點。不判定學生表現。 */
export function scenarioPractice(input = {}) {
  const locale = input.locale;
  const scenario = text(input.scenario);
  const roles = list(input.roles);
  const pattern = text(input.targetPattern);
  const gaps = [];
  const add = (id, zh, english) => gaps.push({ id, message: pick(locale, zh, english) });
  if (!scenario) add("scenario-missing", "還沒有情境（例如在餐廳點餐）；先寫下學生要在什麼場合說話或做事。", "No scenario yet (such as ordering in a restaurant); write where students will speak or act.");
  if (roles.length < 2) add("roles-missing", "角色少於兩個；情境練習至少要有兩個角色才能輪替對話。", "Fewer than two roles; scenario practice needs at least two roles to take turns.");
  if (!pattern) add("pattern-missing", "還沒有目標句型或要練的說法；先寫下這一輪只練哪一句。", "No target pattern yet; write the one pattern this round practises.");
  return {
    ok: true,
    capability: "scenario_practice",
    scenario: scenario || null,
    roles,
    targetPattern: pattern || null,
    gaps,
    flow: [
      pick(locale, "示範：老師先和一位學生完整演一次，學生只聽和看。", "Model: the teacher acts it out once with one student while others watch and listen."),
      pick(locale, "輪替：兩人一組照角色練，練完交換角色再來一次。", "Rotate: pairs practise in role, then swap roles and repeat."),
      pick(locale, "獨立：拿掉句型提示卡，只給情境，學生自己完成。", "Independent: remove the pattern card; give only the scenario and let students complete it."),
    ],
    observationPoints: [
      pick(locale, "學生有沒有自己開口用目標句型，還是只跟著唸。", "Whether students use the target pattern on their own or only repeat after others."),
      pick(locale, "卡住時是詞彙問題、句型問題，還是不知道下一步說什麼。", "When stuck, whether it is vocabulary, the pattern, or not knowing what comes next."),
    ],
    limits: pick(locale, "這是固定練習流程，不是依情境生成的對話；學生表現如何請您現場觀察判斷。", "This is a fixed practice flow, not dialogue generated for the scenario; judge student performance from your own observation."),
  };
}

/** 路徑規劃：依起點、目標與可用時間排固定階段與每階段證據點。不保證成效。 */
export function planPath(input = {}) {
  const locale = input.locale;
  const start = text(input.start);
  const goal = text(input.goal);
  const minutes = Number(input.minutes) > 0 ? Math.round(Number(input.minutes)) : null;
  const gaps = [];
  const add = (id, zh, english) => gaps.push({ id, message: pick(locale, zh, english) });
  if (!start) add("start-missing", "還沒有起點（學生現在會什麼）；沒有起點，路徑只能從頭排起。", "No starting point yet (what students can already do); without it, the path can only start from zero.");
  if (!goal) add("goal-missing", "還沒有目標；先寫下最後要學生做到什麼，路徑才有終點。", "No goal yet; write what students should finally be able to do, so the path has an end.");
  if (!minutes) add("time-missing", "還沒有可用時間（分鐘）；先估一個總時間，階段才排得下。", "No available time in minutes yet; estimate a total so the stages can fit.");
  const share = (ratio) => (minutes ? Math.max(1, Math.round(minutes * ratio)) : null);
  const stage = (zhName, enName, ratio, zhEvidence, enEvidence) => ({
    name: pick(locale, zhName, enName),
    minutes: share(ratio),
    evidencePoint: pick(locale, zhEvidence, enEvidence),
  });
  return {
    ok: true,
    capability: "plan_path",
    start: start || null,
    goal: goal || null,
    totalMinutes: minutes,
    gaps,
    stages: [
      stage("起點確認", "Check the starting point", 0.2, "用一小題確認學生現在會什麼，記下幾位做到。", "One small task to confirm what students can do now; note how many manage it."),
      stage("引導練習", "Guided practice", 0.5, "有提示的練習，收集一份作答看卡在哪裡。", "Practice with support; collect one piece of work to see where students get stuck."),
      stage("獨立產出", "Independent production", 0.3, "拿掉提示的產出，和目標逐項對照。", "Production without support, compared item by item against the goal."),
    ],
    limits: pick(locale, "這是固定三階段模板，不是依內容生成的課表；時間分配與成效請您依班級狀況調整判斷。", "This is a fixed three-stage template, not a timetable generated from your content; adjust timing and judge effect for your class yourself."),
  };
}

/** 對話預演：依對話對象與要談的重點給開場／追問／收尾固定句框。不代寫整段對話。 */
export function rehearseConversation(input = {}) {
  const locale = input.locale;
  const counterpart = text(input.counterpart);
  const points = list(input.points);
  const gaps = [];
  const add = (id, zh, english) => gaps.push({ id, message: pick(locale, zh, english) });
  if (!counterpart) add("counterpart-missing", "還沒有寫對話對象是誰（例如家長、同事）；對象不同，開場的說法也不同。不要寫姓名等識別資訊。", "No counterpart yet (such as a parent or colleague); the opening depends on who it is. Do not include names or identifying details.");
  if (!points.length) add("points-missing", "還沒有要談的重點；先列出這一場對話最想談成的一到三件事。", "No talking points yet; list the one to three things this conversation most needs to cover.");
  if (points.length > 3) add("points-many", `重點有 ${points.length} 項，一場對話談不完；先挑最重要的三項，其餘另約。`, `${points.length} points is too many for one conversation; pick the three most important and schedule the rest.`);
  return {
    ok: true,
    capability: "rehearse_conversation",
    counterpart: counterpart || null,
    points,
    gaps,
    frames: {
      opening: pick(locale, "先謝謝對方撥時間，一句話說今天想談什麼、希望談完有什麼結果。", "Thank them for their time, then say in one sentence what you want to discuss and what outcome you hope for."),
      followUps: points.slice(0, 3).map((p) => pick(locale, `談到「${p}」時，先說您看到的事實，再問對方怎麼看。`, `On “${p}”, state the fact you observed first, then ask how they see it.`)),
      closing: pick(locale, "收尾時重述雙方同意的下一步與時間，沒談完的約下一次。", "Close by restating the agreed next step and timing; schedule anything unfinished."),
    },
    limits: pick(locale, "這是固定句框，不是替您寫好的對話稿；實際說法與判斷由您決定，也請不要輸入姓名等識別資訊。", "These are fixed sentence frames, not a script written for you; wording and judgement stay yours, and please do not enter names or identifying details."),
  };
}

/** 成果分析：彙整老師給的成果證據清單並排呈現。不下因果結論、不排名。 */
export function analyzeOutcomes(input = {}) {
  const locale = input.locale;
  const evidence = list(input.evidence);
  const findings = [];
  const add = (id, zh, english) => findings.push({ id, message: pick(locale, zh, english) });
  if (!evidence.length) add("evidence-missing", "還沒有成果證據；先列出看得到的證據（例如幾位學生做到、作品或作答片段），不要只寫感覺。", "No outcome evidence yet; list what can be seen (such as how many students managed it, or pieces of work), not just impressions.");
  else {
    if (evidence.length === 1) add("evidence-single", "只有一項證據，可能是單一來源或個案；再補一項不同來源的證據再下判斷。", "Only one piece of evidence, possibly a single source or one case; add evidence from another source before judging.");
    if (!evidence.some((e) => /[\d０-９]/.test(e)))
      add("evidence-no-numbers", "證據裡沒有數字（例如幾位、幾成）；補上人數或比例，才看得出是多數還是少數。", "No numbers in the evidence (such as counts or proportions); add them to see whether it is most students or only a few.");
  }
  return {
    ok: true,
    capability: "analyze_outcomes",
    evidenceCount: evidence.length,
    evidence,
    findings,
    prompts: [
      pick(locale, "這些證據一起指向什麼？有沒有哪一項和其餘的相反？", "What do these pieces point to together? Does any one of them point the other way?"),
      pick(locale, "還缺哪一種證據，補上之後判斷會不會改變？", "What kind of evidence is still missing, and could it change the judgement?"),
    ],
    limits: pick(locale, "這只彙整您給的證據並提醒缺漏，不下因果結論、不排名；成果如何解讀由您判斷。", "This only gathers the evidence you gave and flags gaps; no causal conclusions and no ranking. Interpretation stays with you."),
  };
}


/**
 * OPT-04 check_alignment：把工作表的 checkSheet 固定規則包成可呼叫能力。
 * 輸入 { goal, evidence_task, lang }，可加 activities／attempt／accuracy／
 * parallel_task／scaffold。回傳提醒清單（id 與觸發文字），不打分數。
 * 規則與 lib/portfolio/checks.ts 同源（看文字線索，不懂意思，可能誤判）。
 */
const alignUse = /使用|運用|應用|用上|用出|用對|做出|\b(?:us(?:e|es|ing)|make|produce|apply|create)\b/i;
const alignPrompts = /提示|句型|單字表|字庫|詞彙表|生詞表|公式表|\b(?:sentence (?:frame|starter|card)s?|word (?:bank|list)s?|vocabulary list|hints?|prompts)\b/i;
const alignNumber = /[\d０-９%％]|百分之|一半|全班|\b(?:half|third|quarter|all|most|none|one|two|three|four|five|six|seven|eight|nine|ten|percent)\b/i;
const alignLeftOut = /(?:不|沒有?|別|無|拿掉|收起|收掉)[^，。；\n]{0,12}|\b(?:no|not|without|never|don[’']t|remove|put away)\b[^,.;\n]{0,40}/gi;
const alignGiven = (t) => t.replace(alignLeftOut, " ");
const alignFind = (pattern, t) => [...new Set([...t.matchAll(new RegExp(pattern.source, "gi"))].map(([w]) => w))];

export function checkAlignment(input = {}) {
  const locale = input.lang === "en" || input.locale === "en" ? "en" : "zh";
  const goal = text(input.goal);
  const evidenceTask = text(input.evidence_task ?? input.evidenceTask ?? input.task);
  const activities = text(input.activities);
  const attempt = text(input.attempt);
  const accuracy = text(input.accuracy);
  const parallel = text(input.parallel_task ?? input.parallelTask);
  const scaffold = text(input.scaffold);
  const checks = [];
  const add = (id, field, matched, zh, english) =>
    checks.push({ id, field, matched, message: pick(locale, zh, english) });

  const goalGiven = alignGiven(goal);
  const wantsUse = produce.test(goalGiven) || alignUse.test(goalGiven);
  if (!goal) add("goal-missing", "goal", [], "還沒有寫學習目標，無法檢查對齊。", "No learning goal yet, so alignment cannot be checked.");
  else if (vague.test(goal) && !wantsUse)
    add("vague-outcome", "goal", alignFind(vague, goal), "目標用了看不見的動詞；改寫成學生做得出來的事。", "The goal uses an invisible verb; rewrite it as something students visibly do.");

  const evidence = alignGiven(evidenceTask);
  if (!evidenceTask) add("evidence-missing", "evidence_task", [], "還沒有寫證據任務：學生要做什麼，讓您看得出目標達成？", "No evidence task yet: what will students do that shows the goal is met?");
  else {
    if (wantsUse && recogniseOnly.test(evidence) && !produce.test(evidence))
      add("evidence-recognition", "evidence_task", alignFind(recogniseOnly, evidence), "目標要學生自己產出，但證據任務只讓學生選出或填入現成答案，兩邊沒有對準。", "The goal asks students to produce, but the evidence task only asks them to recognise or fill in; they do not align.");
    const promptWords = alignFind(alignPrompts, evidence);
    if (promptWords.length) add("evidence-prompted", "evidence_task", promptWords, "證據任務帶著提示；想看學生能不能自己用，要有一版拿掉提示。", "The evidence task carries prompts; to see independent use, include a version without them.");
    if (!attempt || !accuracy) add("measure-incomplete", !attempt ? "attempt" : "accuracy", [], "作答率或正確率標準還沒寫，判讀時沒有依據。", "The attempt or accuracy standard is missing, so judgement has no basis.");
    else if (!alignNumber.test(attempt) || !alignNumber.test(accuracy))
      add("measure-no-number", !alignNumber.test(attempt) ? "attempt" : "accuracy", [], "標準裡沒有可數的數字（例如至少幾人、正確率多少）。", "The standard has no countable number (such as how many students, or what accuracy).");
    if (!parallel) add("parallel-missing", "parallel_task", [], "還沒有平行任務：換一個情境再做一次，才看得出是真會還是記住答案。", "No parallel task yet: a second context shows real use, not memorised answers.");
    else if (parallel.replace(/[\s\p{P}]/gu, "") === evidenceTask.replace(/[\s\p{P}]/gu, ""))
      add("parallel-same", "parallel_task", [], "平行任務和證據任務一模一樣，換個情境或題材。", "The parallel task is identical to the evidence task; change the context or material.");
  }
  const acts = alignGiven(activities);
  if (activities && wantsUse && recogniseOnly.test(acts) && !produce.test(acts))
    add("activities-recognition", "activities", alignFind(recogniseOnly, acts), "活動只讓學生選出或填入，和目標要的產出沒有對準。", "Activities only ask students to recognise or fill in, which does not match a production goal.");
  if (activities && !scaffold)
    add("scaffold-missing", "scaffold", [], "有活動但沒寫鷹架：學生卡住時先給什麼支持，之後怎麼拿掉？", "Activities are set but no scaffold is described: what support comes first, and how is it removed?");

  return {
    ok: true,
    capability: "check_alignment",
    checks,
    summary: checks.length
      ? pick(locale, `有 ${checks.length} 個提醒，先處理最影響判讀的一項就好。`, `${checks.length} reminder(s); start with the one that most affects judgement.`)
      : pick(locale, "目標與證據任務看起來對得上；這是規則檢查，不是品質保證，仍請您親自看過。", "Goal and evidence task look aligned; this is a rule check, not a quality guarantee — please still read it yourself."),
    limits: pick(locale, "規則只看文字線索，看不懂意思，可能誤判；不打分數、不代替您的判斷。", "Rules only read textual cues, not meaning, and can be wrong; no score, and no substitute for your judgement."),
  };
}

/** 已建能力清單：宣告與實作的單一來源。未列在這裡的能力就是未建，不宣告。 */
export const capabilities = [
  { name: "assessment_quality_review", run: reviewAssessmentQuality },
  { name: "material_to_task", run: materialToTask },
  { name: "answer_diagnosis", run: diagnoseAnswer },
  { name: "reflection_guide", run: guideReflection },
  { name: "adapt_content", run: adaptContent },
  { name: "scenario_practice", run: scenarioPractice },
  { name: "plan_path", run: planPath },
  { name: "rehearse_conversation", run: rehearseConversation },
  { name: "analyze_outcomes", run: analyzeOutcomes },
  { name: "check_alignment", run: checkAlignment },
];
