import type { Localized } from "../lib/course/types.ts";

/**
 * The no-model version of the challenge diagnosis: fixed questions, fixed hypotheses.
 * Which hypotheses appear, their order, and what supports them follow from the options picked.
 * The teacher's own words are never analysed; {topic} is only copied into the worksheet drafts.
 * Draft pilot: written by Claude, not yet reviewed by an expert.
 */
export type Option<L> = { id: string; label: L };
export type TreeHypothesis<L> = {
  id: string;
  text: L;
  /** Option ids of the later questions that speak for or against it. */
  supports: string[];
  against: string[];
  /** What would show that this is not the cause. */
  refute: L;
  missing: L;
  prefill: { outcome: L; evidence: L; activities: L; nextStep: L };
};
export type Situation<L> = Option<L> & {
  /** How Unit 1 relates to this situation, and where it does not help. */
  fit: L;
  /** Stands in for {topic} when the teacher leaves the topic empty. */
  topicFallback: L;
  hypotheses: TreeHypothesis<L>[];
};
export type OptionTree<L = Localized> = {
  situations: Situation<L>[];
  independent: Option<L>[];
  practice: Option<L>[];
};

export const optionTree: OptionTree = {
  independent: [
    { id: "wrong", label: { zh: "看過，大多用錯", en: "Yes, and most got it wrong" } },
    { id: "rare", label: { zh: "看過，但很少人用", en: "Yes, but few students tried it" } },
    { id: "ok", label: { zh: "看過，大多用得不錯", en: "Yes, and most did well" } },
    { id: "unseen", label: { zh: "還沒看過", en: "Not yet" } },
  ],
  practice: [
    { id: "explain", label: { zh: "聽講解、抄筆記", en: "Listening to explanations and taking notes" } },
    { id: "guided", label: { zh: "選擇、填空或照句型換字", en: "Multiple choice, gap-fill or substitution" } },
    { id: "frames", label: { zh: "有句型提示，內容自己想", en: "Sentence frames, with students’ own content" } },
    { id: "free", label: { zh: "沒有提示，自己寫一段或說一段", en: "Writing or speaking freely, with no prompts" } },
  ],
  situations: [
    {
      id: "recognise",
      label: { zh: "考試會，自己寫或說就用不出來", en: "They pass the test but can’t use it in their own writing or speaking" },
      topicFallback: { zh: "這個用法", en: "this form" },
      fit: {
        zh: "和你的情況很接近：案例裡的學生答對了選擇題，自己寫的時候卻很少用，用了也常常不對。",
        en: "This is close to your situation: the students in the case answered multiple-choice questions correctly, but rarely used the form in their own writing and often got it wrong.",
      },
      hypotheses: [
        {
          id: "not-thought-of",
          text: { zh: "學生認得這個用法，但自己寫或說的時候，還想不到要用。", en: "Students recognise the form, but it doesn’t come to mind when they write or speak." },
          supports: ["rare", "wrong", "guided"],
          against: ["ok"],
          refute: { zh: "如果選擇題也錯很多，問題可能更早就出現了。", en: "Many wrong multiple-choice answers would suggest the trouble starts earlier." },
          missing: { zh: "幾句學生沒有選項、沒有提示時自己寫的句子。", en: "A few sentences students wrote with no options and no prompts." },
          prefill: {
            outcome: { zh: "學生在沒有提示時，會想到用{topic}，並寫出自己的句子。", en: "With no prompts, students think of using {topic} and write their own sentences." },
            evidence: { zh: "自由寫作五分鐘：有幾個學生嘗試用{topic}，其中幾個用對。", en: "Five minutes of free writing: how many students try {topic}, and how many get it right." },
            activities: { zh: "先看一個完整的例子，再用句型提示寫一句，最後拿掉提示自己寫。", en: "Read one full example, write a sentence with a frame, then write one with the frame removed." },
            nextStep: { zh: "下一堂課最後五分鐘，請學生不看課本寫三句話。收回來後，數一數有幾個人用到{topic}。", en: "In the last five minutes of the next lesson, have students write three sentences with books closed. Collect them and count how many used {topic}." },
          },
        },
        {
          id: "prompts-stay",
          text: { zh: "練習一直有提示。提示一拿掉，學生就不知道怎麼開始。", en: "Practice always comes with prompts. Once they are gone, students don’t know how to start." },
          supports: ["guided", "frames"],
          against: ["free"],
          refute: { zh: "如果學生已經常常自己寫，還是用不出來，就不是這個原因。", en: "If students often write freely and still can’t use it, this isn’t the cause." },
          missing: { zh: "最近三次練習的題型，以及提示是什麼時候拿掉的。", en: "What the last three practice tasks looked like, and when the prompts were removed." },
          prefill: {
            outcome: { zh: "提示一步步減少後，學生能自己寫出用到{topic}的句子。", en: "As prompts are removed step by step, students write sentences with {topic} on their own." },
            evidence: { zh: "同一種題目做兩次，一次有提示、一次沒有，比較用對的句數。", en: "The same kind of task twice, with and without prompts, comparing how many sentences are correct." },
            activities: { zh: "同一份練習分三次做：給完整句型、只給開頭、完全不給。", en: "Do the same practice three times: full frame, opening words only, then nothing." },
            nextStep: { zh: "拿一份做過的練習，把選項或句型擦掉，請學生再做三題。", en: "Take a practice sheet students have done, remove the options or frames, and have them redo three items." },
          },
        },
        {
          id: "check-mismatch",
          text: { zh: "考試看得出學生認不認得，卻還沒看到他們自己會不會用。", en: "The test shows whether students recognise it, but you haven’t yet seen whether they can use it themselves." },
          supports: ["unseen", "guided"],
          against: ["free"],
          refute: { zh: "如果平常就會看學生自己寫的句子，就不是這個原因。", en: "If you regularly look at sentences students write themselves, this isn’t the cause." },
          missing: { zh: "把這一課的目標和最近一次小考放在一起，看兩邊說的是不是同一件事。", en: "Put this lesson’s goal next to the latest quiz and see whether both ask for the same thing." },
          prefill: {
            outcome: { zh: "學生能在自己的句子裡正確使用{topic}，不只是從選項裡挑對。", en: "Students use {topic} correctly in their own sentences, not just pick it from options." },
            evidence: { zh: "小考加一題沒有選項的造句題，看學生會不會用{topic}。", en: "Add one sentence-writing item with no options to the quiz and see whether students can use {topic}." },
            activities: { zh: "先寫好那一題檢查題，再回頭安排做得到它所需要的練習。", en: "Write that check item first, then plan the practice students need to do it." },
            nextStep: { zh: "下次小考把一題選擇題換成造句題，比較兩種題目的結果。", en: "In the next quiz, swap one multiple-choice item for a sentence-writing item and compare the results." },
          },
        },
      ],
    },
    {
      id: "confuse",
      label: { zh: "幾個相近的用法分不清楚", en: "They mix up forms that are close to each other" },
      topicFallback: { zh: "這幾個用法", en: "these forms" },
      fit: {
        zh: "案例教的是現在完成式，主題可能和你的不同。可以借用的是這個看法：你想讓學生做到什麼、你拿什麼來看、平常怎麼練——這三件事有沒有對上。它不會教你怎麼解釋這幾個用法的差別。",
        en: "The case is about the present perfect, so the topic may differ from yours. What you can borrow is this way of looking at it: what you want students to be able to do, what you look at to tell, and how they usually practise. Do those three match? It won’t show you how to explain the difference between these forms.",
      },
      hypotheses: [
        {
          id: "learned-apart",
          text: { zh: "這幾個用法是分開教、分開練的，學生沒有放在一起比較過。", en: "The forms were taught and practised separately, so students have never compared them side by side." },
          supports: ["explain", "guided"],
          against: ["ok"],
          refute: { zh: "如果學生說得出差別，句子卻還是錯，就不是這個原因。", en: "If students can explain the difference but still get the sentences wrong, this isn’t the cause." },
          missing: { zh: "請學生用自己的話說說看：這幾個用法差在哪裡。", en: "Students’ own words on how these forms differ." },
          prefill: {
            outcome: { zh: "學生說得出{topic}差在哪裡，並各寫一個正確的句子。", en: "Students can say what is different about {topic} and write one correct sentence for each." },
            evidence: { zh: "請學生各寫一句，並說明為什麼這樣選。句子和理由分開看。", en: "Students write one sentence each and say why they chose that form. Look at sentences and reasons separately." },
            activities: { zh: "把例句並排，找出主詞和後面接的東西有什麼不同，再自己造句。", en: "Put examples side by side, find how the subjects and what follows differ, then write new sentences." },
            nextStep: { zh: "把{topic}的例句並排寫在黑板上，先請學生找出不同，再講規則。", en: "Write examples of {topic} side by side on the board. Let students find the differences before you give the rule." },
          },
        },
        {
          id: "first-language",
          text: { zh: "學生先想中文，再一個字一個字翻成英文，句子就跟著中文的說法走。", en: "Students think of the sentence in their first language, then translate it word by word, so it comes out the way that language would say it." },
          supports: ["wrong"],
          against: ["ok"],
          refute: { zh: "如果錯的地方和母語的說法無關，就不是這個原因。", en: "If the errors have nothing to do with how the first language says it, this isn’t the cause." },
          missing: { zh: "挑三個錯句，請學生說出當時想的是哪一句母語。", en: "For three wrong sentences, what students were trying to say in their first language." },
          prefill: {
            outcome: { zh: "學生能先決定主詞，再選{topic}裡合適的用法寫完句子。", en: "Students decide on the subject first, then choose the right form from {topic} and finish the sentence." },
            evidence: { zh: "看學生的句子時分開數：主詞選對幾句，後面的句型寫對幾句。", en: "Count separately: how many sentences have the right subject, and how many have the right pattern after it." },
            activities: { zh: "先圈出主詞，再選用法，最後寫出完整的句子。", en: "Circle the subject, choose the form, then write the full sentence." },
            nextStep: { zh: "選三個常見的錯句，全班一起改主詞，再請每個人用{topic}寫一句新的。", en: "Pick three common wrong sentences and fix the subjects together. Then everyone writes a new sentence with {topic}." },
          },
        },
        {
          id: "never-mixed",
          text: { zh: "每次只練一個用法，學生沒有練過自己選要用哪一個。", en: "Each practice covers one form, so students have never had to choose between them." },
          supports: ["guided", "frames"],
          against: ["free"],
          refute: { zh: "如果混在一起練習時都選對，只有自己寫才錯，就不是這個原因。", en: "If students choose correctly in mixed practice and only go wrong in free writing, this isn’t the cause." },
          missing: { zh: "最近的練習裡，有沒有哪一份同時放了這幾個用法。", en: "Whether any recent practice put these forms together." },
          prefill: {
            outcome: { zh: "看到一個情境時，學生能自己從{topic}裡選出合適的用法。", en: "Given a situation, students choose the right form from {topic} themselves." },
            evidence: { zh: "給四個情境、不給選項，看學生各選了什麼、句子對不對。", en: "Give four situations and no options. See which form students choose and whether the sentence is right." },
            activities: { zh: "先分開練，再把幾個用法混在同一份練習，最後給情境自己寫。", en: "Practise each form alone, then mix them in one task, then write from a situation." },
            nextStep: { zh: "出四個情境，不說要用哪一個，請學生自己從{topic}裡選，再寫成句子。", en: "Give four situations without saying which form to use. Students choose from {topic} and write the sentences." },
          },
        },
      ],
    },
    {
      id: "silent",
      label: { zh: "學生不開口，或只回答單字", en: "They stay quiet or answer in single words" },
      topicFallback: { zh: "這個主題", en: "this topic" },
      fit: {
        zh: "案例談的是寫作，不是開口說。可以借用的是這個看法：你想讓學生做到什麼、你拿什麼來看、平常怎麼練——這三件事有沒有對上。學生害怕開口的部分，這堂課幫不上忙。",
        en: "The case is about writing, not speaking. What you can borrow is this way of looking at it: what you want students to be able to do, what you look at to tell, and how they usually practise. Do those three match? It won’t help with students’ fear of speaking.",
      },
      hypotheses: [
        {
          id: "no-time",
          text: { zh: "學生有話想說，但沒有時間準備，來不及組成句子。", en: "Students have something to say but no time to put a sentence together." },
          supports: ["rare", "explain"],
          against: [],
          refute: { zh: "如果先給兩分鐘寫下來，學生還是說不出來，就不是這個原因。", en: "If students still can’t speak after two minutes to write notes, this isn’t the cause." },
          missing: { zh: "同一種問題，直接問和先寫再說，各有幾個人開口。", en: "How many students speak when asked directly, and how many when they write first." },
          prefill: {
            outcome: { zh: "準備兩分鐘後，學生能用完整的句子談{topic}。", en: "After two minutes to prepare, students talk about {topic} in full sentences." },
            evidence: { zh: "數一數有幾個學生說出完整的句子，而不是只說單字。", en: "Count how many students say a full sentence rather than a single word." },
            activities: { zh: "先自己寫，再說給旁邊的同學聽，最後才對全班說。", en: "Write alone, tell a neighbour, then speak to the class." },
            nextStep: { zh: "下一堂課問和{topic}有關的問題時，先給兩分鐘寫，再兩人互說，最後請三組分享。", en: "When you ask about {topic} next lesson, give two minutes to write, let pairs talk, then ask three pairs to share." },
          },
        },
        {
          id: "one-word-enough",
          text: { zh: "問題用一個單字就能回答，學生沒有理由說完整的句子。", en: "One word is enough to answer the question, so students have no reason to say more." },
          supports: ["guided", "explain"],
          against: ["free"],
          refute: { zh: "如果問的是要說明理由的問題，學生還是只答單字，就不是這個原因。", en: "If students still give one word when the question asks for a reason, this isn’t the cause." },
          missing: { zh: "上一堂課問過的五個問題，各用幾個字就能回答。", en: "How many words it takes to answer each of the last five questions you asked in class." },
          prefill: {
            outcome: { zh: "談到{topic}時，學生能用一句話回答，並加上一個理由。", en: "When talking about {topic}, students answer in a sentence and add a reason." },
            evidence: { zh: "記下學生的回答是單字、一句話，還是一句話加理由。", en: "Note whether each answer is a word, a sentence, or a sentence with a reason." },
            activities: { zh: "先示範一個有理由的回答，再給句子開頭，最後不給提示。", en: "Model an answer with a reason, give sentence openers, then remove them." },
            nextStep: { zh: "把一個和{topic}有關的是非題，改成「你選哪一個？為什麼？」，看回答有沒有變長。", en: "Turn one yes/no question about {topic} into “Which would you choose, and why?” See whether answers get longer." },
          },
        },
        {
          id: "afraid",
          text: { zh: "學生在全班面前怕說錯，寧可不說。", en: "In front of the class, students are afraid of getting it wrong, so they would rather say nothing." },
          supports: [],
          against: [],
          refute: { zh: "如果兩人一組時也不開口，就不是這個原因。", en: "If students also stay quiet in pairs, this isn’t the cause." },
          missing: { zh: "同一種問題，兩人互說和在全班面前說，開口的人數差多少。", en: "How many students speak in pairs compared with in front of the class." },
          prefill: {
            outcome: { zh: "學生能在兩人小組裡，用完整的句子談{topic}。", en: "In pairs, students talk about {topic} in full sentences." },
            evidence: { zh: "走動時記下哪幾組兩個人都說過話，先不糾正。", en: "Walk around and note which pairs both spoke. Don’t correct yet." },
            activities: { zh: "兩人互說，換一個同學再說一次，有意願的人才對全班說。", en: "Talk in pairs, change partners and say it again. Only volunteers speak to the class." },
            nextStep: { zh: "把一次關於{topic}的全班問答改成兩人互說，數一數有幾組兩個人都開口了。", en: "Replace one whole-class question about {topic} with pair talk. Count the pairs where both students spoke." },
          },
        },
      ],
    },
    {
      id: "forget",
      label: { zh: "當天會，過幾天就忘了", en: "They can do it that day but forget it within days" },
      topicFallback: { zh: "這個重點", en: "this point" },
      fit: {
        zh: "案例沒有談到遺忘。可以借用的是看證據的方法：當天的好成績證明了什麼，還沒有證明什麼。怎麼安排複習，這堂課不會教。",
        en: "The case doesn’t deal with forgetting. What you can borrow is how to read evidence: what a good result on the day shows, and what it doesn’t. It won’t teach you how to schedule review.",
      },
      hypotheses: [
        {
          id: "not-revisited",
          text: { zh: "教完以後，沒有再讓學生不看筆記、自己用一次。", en: "After the lesson, students never got another chance to use it on their own without their notes." },
          supports: ["explain", "unseen"],
          against: [],
          refute: { zh: "如果之後幾堂課都請學生用過，還是忘記，就不是這個原因。", en: "If students used it in later lessons and still forgot, this isn’t the cause." },
          missing: { zh: "教完後的隔天和一週後，學生各有沒有再用過一次。", en: "Whether students used it again the next day and a week later." },
          prefill: {
            outcome: { zh: "一週後，學生不看筆記，也能用{topic}寫出一句話。", en: "A week later, students can write a sentence with {topic} without looking at their notes." },
            evidence: { zh: "教完當天和一週後，各做一次難度相同的題目，比較結果。", en: "Give tasks of equal difficulty on the day and a week later, and compare." },
            activities: { zh: "每堂課開始先花三分鐘，不看筆記寫出上次學的內容。", en: "Start each lesson with three minutes of writing what was learned last time, notes closed." },
            nextStep: { zh: "下一堂課一開始，請學生不看筆記，寫出一句用到{topic}的句子。", en: "Start the next lesson by asking students to write one sentence with {topic}, notes closed." },
          },
        },
        {
          id: "still-visible",
          text: { zh: "當天會，是因為例句還在眼前，不是記住了。", en: "They could do it that day because the examples were in front of them, not because they remembered." },
          supports: ["guided", "frames"],
          against: ["free"],
          refute: { zh: "如果當天擦掉例句也寫得出來，就不是這個原因。", en: "If students could write it that day with the examples erased, this isn’t the cause." },
          missing: { zh: "當天下課前擦掉例句，學生還寫不寫得出來。", en: "Whether students can still write it at the end of class with the examples erased." },
          prefill: {
            outcome: { zh: "看不到例句時，學生也能用{topic}寫出一句話。", en: "Students can write a sentence with {topic} when they can’t see an example." },
            evidence: { zh: "擦掉黑板後請學生寫一句，數一數有幾個人寫得出來。", en: "Erase the board, ask for one sentence, and count how many can write it." },
            activities: { zh: "看著例句寫一次，蓋起來再寫一次，最後翻開自己對照。", en: "Write with the example in view, write again with it covered, then uncover and compare." },
            nextStep: { zh: "下課前擦掉黑板上的例句，請學生憑記憶用{topic}寫一句，再自己對答案。", en: "Before class ends, erase the examples. Students write one sentence with {topic} from memory, then check it themselves." },
          },
        },
        {
          id: "one-context",
          text: { zh: "只在同一種題目裡練過，換了題目就想不到可以用。", en: "They practised it in one kind of task, so it doesn’t come to mind in another." },
          supports: ["rare", "guided"],
          against: ["ok"],
          refute: { zh: "如果換了題目也會用，只是時間久了才忘，就不是這個原因。", en: "If they can use it in new tasks and only forget with time, this isn’t the cause." },
          missing: { zh: "給一個沒練過的題目，看有沒有人用到。", en: "Whether anyone uses it in a task they haven’t practised." },
          prefill: {
            outcome: { zh: "換了題目，學生還是會想到用{topic}。", en: "In a new task, students still think of using {topic}." },
            evidence: { zh: "給一個沒練過的題目，看有幾個學生主動用到{topic}。", en: "Give an unfamiliar task and see how many students use {topic} without being told." },
            activities: { zh: "同一個重點放進兩個不同的題目，請學生說出哪裡一樣。", en: "Put the same point into two different tasks and ask students what is the same." },
            nextStep: { zh: "拿一個新題目，先不提醒，看有幾個人用到{topic}。", en: "Give a new task without a reminder and see how many students use {topic}." },
          },
        },
      ],
    },
  ],
};
