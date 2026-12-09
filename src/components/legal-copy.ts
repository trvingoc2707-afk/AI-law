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
        "本工具提供一般性法規資訊，不構成正式法律意見。勞資爭議請撥 1955（勞工諮詢申訴專線）。",
      quickQuestions: [
        "國際學生打工每週可以工作幾小時？需要工作證嗎？",
        "下班騎車回家出車禍，可以請公傷病假嗎？",
        "雇主扣留我的護照和居留證怎麼辦？",
        "提前離職要賠一個月薪水，這合理嗎？",
        "畢業後想留在台灣找工作，居留證怎麼延期？",
        "請病假被扣雙倍日薪，合法嗎？",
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
        "Công cụ này cung cấp thông tin pháp lý chung, không phải ý kiến pháp lý chính thức. Tranh chấp lao động hãy gọi 1955 (đường dây nóng tư vấn lao động).",
      quickQuestions: [
        "Sinh viên quốc tế đi làm thêm mỗi tuần được bao nhiêu giờ? Có cần giấy phép lao động không?",
        "Trên đường đi làm về nhà bị tai nạn xe máy, có được nghỉ ốm do thương tích công việc không?",
        "Chủ giữ hộ chiếu và thẻ cư trú của tôi, phải làm sao?",
        "Nghỉ việc sớm bị phạt một tháng lương, có hợp lý không?",
        "Sau tốt nghiệp muốn ở Đài Loan tìm việc, gia hạn cư trú thế nào?",
        "Nghỉ ốm bị trừ lương gấp đôi, có đúng luật không?",
      ],
    },
  },
};
