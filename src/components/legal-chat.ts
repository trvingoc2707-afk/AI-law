import type { Locale, TopicId } from "./legal-types";
import { TOPIC_ANSWERS, matchTopic, getTopicAnswer } from "./legal-knowledge";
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

function buildGeneralAnswer(message: string, locale: Locale): ChatAnswer {
  const quoted = message.trim().length > 0 ? message.trim() : "";
  const text = pick(
    locale,
    `關於您的問題「${quoted}」，這裡提供一般性說明：\n勞資與移民相關問題在台灣主要受《勞動基準法》、《勞工職業災害保險及保護法》、《就業服務法》等法規規範。若您的問題涉及工資、工時、職災或證件保管，建議直接描述情境，我能對應到具體法條。\n如需正式法律意見，請諮詢律師或撥打 1955 勞工諮詢申訴專線。`,
    `Về câu hỏi của bạn "${quoted}", đây là giải thích chung:\nCác vấn đề lao động và nhập cư tại Đài Loan chủ yếu được điều chỉnh bởi Luật Chuẩn mực Lao động, Luật Bảo hiểm và Bảo vệ Tai nạn Chuyển nghề, và Luật Dịch vụ Việc làm. Nếu câu hỏi của bạn liên quan đến tiền lương, giờ làm, tai nạn chuyển nghề hay giấy tờ, hãy mô tả tình huống cụ thể để tôi đối chiếu với điều luật phù hợp.\nĐể có ý kiến pháp lý chính thức, hãy tham khảo luật sư hoặc gọi đường dây nóng 1955.`
  );
  return { topic: "general", answer: null, text, citation: null };
}

/**
 * Build a reply for the user's message by matching it to a topic (Vietnamese
 * or Traditional Chinese) and returning the corresponding legal guidance and
 * law citation. There is no default answer about passport/ARC retention: an
 * unmatched question produces a general reply tailored to the user's input.
 */
export function answerLegalQuestion(message: string, locale: Locale): ChatAnswer {
  const topic = matchTopic(message);
  if (topic === "general") {
    return buildGeneralAnswer(message, locale);
  }

  const answer = getTopicAnswer(topic);
  if (!answer) return buildGeneralAnswer(message, locale);

  const lines = answer.advice[locale];
  const text = [answer.summary[locale], "", ...lines].join("\n");
  return { topic, answer, text, citation: answer.citation };
}

export function initialMessages(locale: Locale): ChatMessage[] {
  return [
    {
      id: "welcome",
      role: "assistant",
      text: pick(
        locale,
        "您好！我是 AI 勞資與移民法規助手。請用中文或越南文描述您的問題，例如：\n• 下班騎車回家出車禍，可以請公傷病假嗎？\n• 雇主扣我的護照和居留證怎麼辦？\n• 這個月加班超過 20 小時，雇主卻扣我的錢。\nTôi có thể trả lời bằng tiếng Việt hoặc tiếng Trung.",
        "Xin chào! Tôi là trợ lý AI về lao động và nhập cư. Hãy mô tả vấn đề bằng tiếng Việt hoặc tiếng Trung, ví dụ:\n• Trên đường đi làm về nhà bị tai nạn xe máy, có được nghỉ ốm do thương tích công việc không?\n• Chủ sử dụng lao động giữ hộ chiếu và thẻ cư trú của tôi, phải làm sao?\n• Tháng này tôi làm thêm quá 20 giờ nhưng bị trừ lương."
      ),
    },
  ];
}

export type { TopicId };
