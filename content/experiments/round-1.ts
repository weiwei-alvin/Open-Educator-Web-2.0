import type { Localized } from "../../lib/course/types.ts";

export type Sample<L = Localized> = {
  id: string;
  subject: L;
  /** Suggested stage; the teacher decides. */
  suits: L;
  question: L;
  /** The answer students read, one sentence each. */
  answer: L[];
  /** Index in `answer` of the one key error. */
  errorAt: number;
  why: L;
  correct: L;
  /** What students may circle instead, and how to respond. */
  watchFor: L;
  easier: L;
  harder: L;
};

export type Round<L = Localized> = {
  id: string;
  /** First day in Taipei, or null while the date has not been announced. */
  startsOn: string | null;
  samples: Sample<L>[];
};

/**
 * Drafts written with AI, errors planted on purpose, not yet reviewed by a subject teacher.
 * The page says so. Each answer has exactly one wrong statement.
 */
export const round1: Round = {
  id: "round-1",
  // Proposed date, waiting for the project owner's decision.
  startsOn: "2027-01-04",
  samples: [
    {
      id: "chinese",
      subject: { zh: "國文", en: "Chinese literature" },
      suits: { zh: "國中、高中", en: "Lower and upper secondary" },
      question: {
        zh: "陶淵明在〈五柳先生傳〉裡寫：「好讀書，不求甚解；每有會意，便欣然忘食。」這裡的「不求甚解」是什麼意思？",
        en: "In “The Biography of Master Five Willows”, Tao Yuanming writes (in translation): “He loves reading but does not insist on exact explanations; whenever he grasps the meaning, he is so happy that he forgets to eat.” What does “does not insist on exact explanations” mean here?",
      },
      answer: [
        { zh: "〈五柳先生傳〉表面上在寫一位五柳先生，一般認為寫的就是陶淵明自己。", en: "The piece appears to describe a man called Master Five Willows, but he is usually taken to be Tao Yuanming himself." },
        { zh: "文中說他喜歡讀書，讀到有所領會時，會高興得忘了吃飯。", en: "It says that he loves reading, and that when he grasps something he is so happy he forgets to eat." },
        { zh: "「不求甚解」是說他讀書只看表面，不想弄懂內容，這是陶淵明在批評自己不夠認真。", en: "“Does not insist on exact explanations” means that he reads only on the surface and does not care to understand, so Tao is criticising himself for not being serious enough." },
        { zh: "從這幾句，也看得出他讀書不是為了名利，而是因為喜歡。", en: "These lines also suggest that he reads because he enjoys it, and not for fame or money." },
      ],
      errorAt: 2,
      why: {
        zh: "這是拿今天的成語意思去讀古文。今天說「不求甚解」，多半是批評人不肯深入了解；原文緊接著說「每有會意，便欣然忘食」，可見他在意的是領會，不是不想懂。",
        en: "It reads the phrase as carelessness, but the very next words say that he is overjoyed whenever he grasps the meaning. He does care about understanding.",
      },
      correct: {
        zh: "這裡的「不求甚解」是說讀書重在領會大意，不拘泥一字一句的解釋。",
        en: "He reads for the meaning as a whole and does not get stuck on explaining every single word.",
      },
      watchFor: {
        zh: "學生可能會圈第一句，認為作者和五柳先生是兩個人。可以請他說說依據，再回到原文前後句。",
        en: "Students may circle the first sentence, thinking the author and Master Five Willows are two people. Ask for their reasons, then return to the lines before and after.",
      },
      easier: { zh: "先告訴學生，錯誤和「不求甚解」的解釋有關。", en: "Tell students that the error is about how the phrase is explained." },
      harder: { zh: "不提示位置，請學生只用原文的句子證明它錯。", en: "Give no hint, and ask students to prove the error using only words from the passage." },
    },
    {
      id: "english",
      subject: { zh: "英文", en: "English" },
      suits: { zh: "國中、高中", en: "Lower and upper secondary" },
      question: {
        zh: "I lost my key. 和 I have lost my key. 有什麼不同？",
        en: "What is the difference between “I lost my key.” and “I have lost my key.”?",
      },
      answer: [
        { zh: "I lost my key. 用的是過去式，說的是過去發生的一件事。", en: "“I lost my key.” uses the past simple and tells us about something that happened in the past." },
        { zh: "I have lost my key. 用的是現在完成式，重點放在這件事和現在的關係，通常表示鑰匙現在還沒找到。", en: "“I have lost my key.” uses the present perfect. It connects the event to now, and usually means the key is still missing." },
        { zh: "所以想強調鑰匙到現在還沒找到時，可以說 I have lost my key yesterday.", en: "So if you want to stress that the key is still missing, you can say “I have lost my key yesterday.”" },
        { zh: "如果只想交代昨天發生了什麼事，用 I lost my key yesterday. 就可以了。", en: "If you only want to say what happened yesterday, “I lost my key yesterday.” is enough." },
      ],
      errorAt: 2,
      why: {
        zh: "yesterday 指的是已經結束的時間，不能和現在完成式放在同一句。前後的說明都對，所以這一句很容易被當成合理的推論。",
        en: "“Yesterday” is a finished time, so it can’t be used with the present perfect in the same sentence. The explanation around it is right, which makes this look like a sensible next step.",
      },
      correct: {
        zh: "可以說 I have lost my key. 或 I lost my key yesterday, and I still can’t find it.",
        en: "Say “I have lost my key.” or “I lost my key yesterday, and I still can’t find it.”",
      },
      watchFor: {
        zh: "學生可能只說「聽起來怪怪的」。請他指出是哪個字造成問題，再換一個時間說法試試看。",
        en: "Students may only say that it sounds odd. Ask which word causes the problem, then try another time expression.",
      },
      easier: { zh: "請學生先圈出答案裡所有表示時間的字。", en: "Ask students to circle every time word in the answer first." },
      harder: { zh: "請學生再寫兩個時間說法：一個可以和現在完成式一起用，一個不行，並說明原因。", en: "Ask for two more time expressions, one that works with the present perfect and one that doesn’t, with reasons." },
    },
    {
      id: "math",
      subject: { zh: "數學", en: "Mathematics" },
      suits: { zh: "國小高年級、國中", en: "Upper primary and lower secondary" },
      question: {
        zh: "小安開車去外婆家，去程時速 60 公里，回程走同一條路，時速 40 公里。來回的平均時速是多少？",
        en: "An drives to her grandmother’s house at 60 km/h and comes back along the same road at 40 km/h. What is her average speed for the whole trip?",
      },
      answer: [
        { zh: "平均時速要看整趟路，也就是總路程除以總時間。", en: "Average speed is about the whole trip: total distance divided by total time." },
        { zh: "去程和回程走的是同一條路，所以兩段路程一樣長。", en: "She takes the same road both ways, so the two parts are the same distance." },
        { zh: "既然路程一樣長，兩個時速就各占一半，平均時速是（60＋40）÷ 2＝50 公里。", en: "Since the distances are equal, each speed counts for half, so the average speed is (60 + 40) ÷ 2 = 50 km/h." },
        { zh: "平均時速應該介於 40 和 60 之間，可以用這一點檢查答案合不合理。", en: "The average should be between 40 and 60, which is one way to check whether an answer is reasonable." },
      ],
      errorAt: 2,
      why: {
        zh: "路程一樣長，花的時間卻不一樣。回程比較慢、開得比較久，所以 40 占的份量比較重，不能直接把兩個時速相加除以二。",
        en: "The distances are equal, but the times are not. She spends longer driving at 40 km/h, so that speed counts for more, and you can’t just add the two and halve.",
      },
      correct: {
        zh: "假設單程 120 公里：去程 2 小時，回程 3 小時，總共 240 公里、5 小時，平均時速是 240 ÷ 5＝48 公里。",
        en: "Say it is 120 km each way: 2 hours there and 3 hours back. That is 240 km in 5 hours, so 240 ÷ 5 = 48 km/h.",
      },
      watchFor: {
        zh: "50 也介於 40 和 60 之間，所以最後一句的檢查抓不到這個錯。可以問學生：合理的答案，就一定正確嗎？",
        en: "50 is also between 40 and 60, so the check in the last sentence doesn’t catch the error. You could ask: is a reasonable answer always a correct one?",
      },
      easier: { zh: "直接告訴學生單程是 120 公里，請他們算出兩段各花多久。", en: "Tell students it is 120 km each way and ask how long each part takes." },
      harder: { zh: "請學生說明：什麼情況下，直接相加除以二會是對的？（兩段花的時間一樣長時。）", en: "Ask when adding and halving would be right. (When both parts take the same time.)" },
    },
    {
      id: "science",
      subject: { zh: "自然", en: "Science" },
      suits: { zh: "國小高年級、國中", en: "Upper primary and lower secondary" },
      question: { zh: "水煮開時，壺嘴外面會冒出白煙。白煙是什麼？", en: "When water boils, a white cloud appears outside the spout of the kettle. What is it?" },
      answer: [
        { zh: "水加熱到沸騰時，會有很多液態的水變成氣態的水蒸氣。", en: "When water is heated until it boils, a lot of liquid water turns into water vapour, which is a gas." },
        { zh: "水蒸氣從壺嘴出來後，碰到比較冷的空氣，溫度就下降。", en: "The water vapour leaves the spout, meets cooler air and cools down." },
        { zh: "我們看到的白煙就是這些水蒸氣，也就是氣態的水。", en: "The white cloud we see is this water vapour, in other words, water as a gas." },
        { zh: "白煙飄遠以後會慢慢消失，但水並沒有不見，而是散到空氣裡了。", en: "The cloud fades as it drifts away, but the water has not gone. It has spread into the air." },
      ],
      errorAt: 2,
      why: {
        zh: "水蒸氣是看不見的氣體。看得見的白煙，是水蒸氣遇冷後凝結成的小水滴。第二句已經提到溫度下降，卻沒有接著說會凝結。",
        en: "Water vapour is an invisible gas. What we can see is tiny drops of liquid water, formed when the vapour cools and condenses. The second sentence mentions the cooling but never says what it leads to.",
      },
      correct: {
        zh: "白煙是很多小水滴，是液態的水。",
        en: "The white cloud is made of many tiny drops of liquid water.",
      },
      watchFor: {
        zh: "學生可能會圈最後一句。可以請他說說小水滴後來去了哪裡：它們又蒸發成看不見的水蒸氣。",
        en: "Students may circle the last sentence. Ask where the drops go: they evaporate and become invisible vapour again.",
      },
      easier: { zh: "先問學生：水蒸氣看得見嗎？", en: "Ask first: can we see water vapour?" },
      harder: { zh: "請學生用同樣的道理，解釋冬天呼氣時為什麼會看到白霧。", en: "Ask students to use the same idea to explain why we can see our breath on a cold day." },
    },
  ],
};
