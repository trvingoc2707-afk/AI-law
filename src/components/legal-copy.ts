import type { Locale } from "./legal-types";

export type Workspace = "chat" | "scanner" | "review" | "interview";

export interface Copy {
  title: string;
  subtitle: string;
  tabs: { id: Workspace; label: string; icon: string }[];
  chat: {
    inputPlaceholder: string;
    send: string;
    disclaimer: string;
    quickQuestions: string[];
  };
}

export const COPY: Record<Locale, Copy> = {
  zh: {
    title: "AI 勞資與移民法規智能助手",
    subtitle: "以中文與越南文協助您了解在台灣的勞動權益",
    tabs: [
      { id: "chat", label: "法規問答", icon: "chat" },
      { id: "scanner", label: "合約掃描", icon: "scan" },
      { id: "review", label: "合約審閱", icon: "review" },
      { id: "interview", label: "面試練習", icon: "interview" },
    ],
    chat: {
      inputPlaceholder: "輸入您的問題，例如：雇主扣留我的居留證…",
      send: "送出",
      disclaimer:
        "本工具提供一般性法規資訊，不構成正式法律意見。緊急請撥 1955（勞工）或 1990（移民）。",
      quickQuestions: [
        "下班騎車回家出車禍，可以請公傷病假嗎？",
        "雇主扣留我的護照和居留證怎麼辦？",
        "這個月加班超過 20 小時，雇主卻扣我的錢。",
      ],
    },
  },
  vi: {
    title: "Trợ lý Pháp lý AI",
    subtitle: "Hiểu quyền lợi lao động của bạn tại Đài Loan bằng tiếng Việt và tiếng Trung",
    tabs: [
      { id: "chat", label: "Hỏi đáp pháp luật", icon: "chat" },
      { id: "scanner", label: "Quét hợp đồng", icon: "scan" },
      { id: "review", label: "Đọc lại hợp đồng", icon: "review" },
      { id: "interview", label: "Luyện phỏng vấn", icon: "interview" },
    ],
    chat: {
      inputPlaceholder: "Nhập câu hỏi của bạn, ví dụ: Chủ giữ thẻ cư trú của tôi…",
      send: "Gửi",
      disclaimer:
        "Công cụ này cung cấp thông tin pháp lý chung, không phải ý kiến pháp lý chính thức. Khẩn cấp hãy gọi 1955 (lao động) hoặc 1990 (nhập cư).",
      quickQuestions: [
        "Trên đường đi làm về nhà bị tai nạn xe máy, có được nghỉ ốm do thương tích công việc không?",
        "Chủ sử dụng lao động giữ hộ chiếu và thẻ cư trú của tôi, phải làm sao?",
        "Tháng này tôi làm thêm quá 20 giờ nhưng bị trừ lương.",
      ],
    },
  },
};
