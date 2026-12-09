import type { Locale, TopicId } from "./legal-types";
import { matchTopic, getTopicAnswer, TOPIC_ANSWERS } from "./legal-knowledge";
import type { TopicAnswer, LawCitation } from "./legal-types";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  citation?: LawCitation | null;
}

export interface ChatAnswer {
  topic: TopicId;
  answer: TopicAnswer | null;
  text: string;
  citation: LawCitation | null;
}

function pick(locale: Locale, zh: string, vi: string): string {
  return locale === "vi" ? vi : zh;
}

const HOTLINE = { zh: "1955", vi: "1955" };

function escalation(locale: Locale, hotline: string = HOTLINE[locale]): string {
  return pick(
    locale,
    `⚠ 若您遇到勞資爭議、雇主違法或需要個案協助，請撥打 ${hotline} 勞工諮詢申訴專線（外籍勞工與學生服務，有越南語與中文服務），或尋求律師與法律扶助基金會協助。`,
    `⚠ Nếu bạn gặp tranh chấp lao động, chủ vi phạm pháp luật hoặc cần hỗ trợ cá nhân, hãy gọi đường dây nóng ${hotline} (tư vấn và khiếu nại lao động — có hỗ trợ tiếng Việt và tiếng Trung), hoặc nhờ luật sư và Ủy ban Hỗ trợ Pháp lý hỗ trợ.`
  );
}

/**
 * Legal areas this assistant recognizes. Used by the smart fallback to pick
 * the closest relevant act instead of returning an unrelated canned answer.
 */
const FALLBACK_AREAS: {
  keywords: string[];
  citation: LawCitation;
  actIntro: { zh: string; vi: string };
}[] = [
  {
    keywords: ["工資", "薪水", "薪資", "工時", "加班", "休假", "勞動契約", "離職", "解僱", "資遣", "調動", "調職", "拒絕"],
    citation: { zh: "勞動基準法", vi: "Luật Chuẩn mực Lao động" },
    actIntro: {
      zh: "您的問題主要屬《勞動基準法》的適用範圍（工資、工時、休假、解僱與契約事項）。",
      vi: "Câu hỏi của bạn thuộc phạm vi áp dụng Luật Chuẩn mực Lao động (tiền lương, giờ làm, nghỉ phép, sa thải và hợp đồng lao động).",
    },
  },
  {
    keywords: ["職災", "工傷", "職業災害", "通勤", "車禍", "受傷", "保險給付"],
    citation: {
      zh: "勞工職業災害保險及保護法",
      vi: "Luật Bảo hiểm và Bảo vệ Tai nạn Chuyển nghề của Người lao động",
    },
    actIntro: {
      zh: "您的問題主要屬《勞工職業災害保險及保護法》的適用範圍（職災給付、公傷病假與醫療保障）。",
      vi: "Câu hỏi của bạn thuộc phạm vi áp dụng Luật Bảo hiểm và Bảo vệ Tai nạn Chuyển nghề (trợ cấp tai nạn, nghỉ ốm công việc và bảo đảm y tế).",
    },
  },
  {
    keywords: ["護照", "居留證", "證件", "聘僱", "中介", "招募", "工作許可", "雇主責任"],
    citation: { zh: "就業服務法", vi: "Luật Dịch vụ Việc làm" },
    actIntro: {
      zh: "您的問題主要屬《就業服務法》的適用範圍（聘僱管理、就業促進與外籍勞工保障）。",
      vi: "Câu hỏi của bạn thuộc phạm vi áp dụng Luật Dịch vụ Việc làm (quản lý tuyển dụng, xúc tiến việc làm và bảo vệ lao động nước ngoài).",
    },
  },
  {
    keywords: ["外國專業人才", "專業人員", "就業金卡", "外籍專業", "留才", "延攬"],
    citation: {
      zh: "外國專業人才延攬及僱用法",
      vi: "Luật Thu hút và Tuyển dụng Nhân tài Chuyên môn Nước ngoài",
    },
    actIntro: {
      zh: "您的問題主要屬《外國專業人才延攬及僱用法》的適用範圍（外籍專業人才的工作、居留與留才優惠）。",
      vi: "Câu hỏi của bạn thuộc phạm vi áp dụng Luật Thu hút và Tuyển dụng Nhân tài Chuyên môn Nước ngoài (làm việc, cư trú và ưu đãi giữ chân nhân tài nước ngoài).",
    },
  },
  {
    keywords: ["健保", "全民健保", "健康保險", "居留", "移民署", "簽證", "入出境", "國籍", "歸化"],
    citation: { zh: "入出國及移民法；全民健康保險法", vi: "Luật Xuất nhập cảnh và Nhập cư; Luật Bảo hiểm Y tế toàn dân" },
    actIntro: {
      zh: "您的問題主要屬《入出國及移民法》與《全民健康保險法》的適用範圍（居留、入出境與健康保險）。",
      vi: "Câu hỏi của bạn thuộc phạm vi áp dụng Luật Xuất nhập cảnh và Nhập cư cùng Luật Bảo hiểm Y tế toàn dân (cư trú, xuất nhập cảnh và bảo hiểm y tế).",
    },
  },
];

function buildGeneralAnswer(message: string, locale: Locale): ChatAnswer {
  const normalized = message.toLowerCase().normalize("NFC");
  const quoted = message.trim().length > 0 ? message.trim() : "";

  // Pick the closest relevant act from the user's own wording; never default
  // to an unrelated topic like passport retention.
  const scored = FALLBACK_AREAS.map((area) => ({
    area,
    hits: area.keywords.filter((k) => normalized.includes(k.toLowerCase())).length,
  })).sort((a, b) => b.hits - a.hits);

  const best = scored[0].hits > 0 ? scored[0].area : null;

  if (best) {
    const text = [
      best.actIntro[locale],
      "",
      pick(
        locale,
        "請提供更多細節（例如：發生了什麼事、雇主說了什麼、金額或日期），我能對應到具體法條與作法。",
        "Hãy cung cấp thêm chi tiết (ví dụ: chuyện gì đã xảy ra, chủ nói gì, số tiền hoặc ngày tháng) để tôi đối chiếu với điều luật và cách xử lý cụ thể."
      ),
      "",
      escalation(locale),
    ].join("\n");
    return { topic: "general", answer: null, text, citation: best.citation };
  }

  const acts = Object.values(TOPIC_ANSWERS).map((a) =>
    locale === "vi" ? a.citation.vi : `《${a.citation.zh}》`
  );
  const uniqueActs = [...new Set(acts)];
  const text = [
    pick(
      locale,
      `關於您的問題「${quoted}」：這個問題我無法對應到特定法條，但台灣的勞資與移民事務主要受 ${uniqueActs.join("、")} 等法規規範。`,
      `Về câu hỏi của bạn "${quoted}": tôi chưa đối chiếu được với điều luật cụ thể, nhưng các vấn đề lao động và nhập cư tại Đài Loan chủ yếu được điều chỉnh bởi ${uniqueActs.join(", ")}.`
    ),
    "",
    pick(
      locale,
      "請用更貼近工作的情境描述問題（例如：工資、工時、請假、職災、證件、居留），我會提供對應法條與建議作法。",
      "Hãy mô tả tình huống gần với công việc của bạn hơn (ví dụ: tiền lương, giờ làm, nghỉ phép, tai nạn lao động, giấy tờ, cư trú) để tôi đưa ra điều luật và cách xử lý phù hợp."
    ),
    "",
    escalation(locale),
  ].join("\n");
  return { topic: "general", answer: null, text, citation: null };
}

/**
 * Build a reply for the user's message by matching it to a topic (Vietnamese
 * or Traditional Chinese) and returning the corresponding legal guidance and
 * law citation. There is no default answer about passport/ARC retention: an
 * unmatched question produces a general reply tailored to the user's input,
 * citing the closest relevant Taiwanese act.
 */
export function answerLegalQuestion(message: string, locale: Locale): ChatAnswer {
  const topic = matchTopic(message);
  if (topic === "general") {
    return buildGeneralAnswer(message, locale);
  }

  const answer = getTopicAnswer(topic);
  if (!answer) return buildGeneralAnswer(message, locale);

  const lines = answer.advice[locale];
  const text = [answer.summary[locale], "", ...lines];
  if (answer.escalate) {
    text.push("", escalation(locale));
  }
  return { topic, answer, text: text.join("\n"), citation: answer.citation };
}

export function initialMessages(locale: Locale): ChatMessage[] {
  return [
    {
      id: "welcome",
      role: "assistant",
      text: pick(
        locale,
        "您好！我是 AI 勞資與移民法規助手。請用中文或越南文描述您的問題，例如：\n• 國際學生打工每週可以工作幾小時？\n• 下班騎車回家出車禍，可以請公傷病假嗎？\n• 雇主扣我的護照和居留證怎麼辦？\n• 畢業後想留在台灣找工作，居留證怎麼延期？\nTôi có thể trả lời bằng tiếng Việt hoặc tiếng Trung.",
        "Xin chào! Tôi là trợ lý AI về lao động và nhập cư. Hãy mô tả vấn đề bằng tiếng Việt hoặc tiếng Trung, ví dụ:\n• Sinh viên quốc tế đi làm thêm mỗi tuần được làm bao nhiêu giờ?\n• Trên đường đi làm về nhà bị tai nạn xe máy, có được nghỉ ốm do thương tích công việc không?\n• Chủ sử dụng lao động giữ hộ chiếu và thẻ cư trú của tôi, phải làm sao?\n• Sau khi tốt nghiệp muốn ở lại Đài Loan tìm việc, gia hạn cư trú thế nào?"
      ),
    },
  ];
}

export type { TopicId };
