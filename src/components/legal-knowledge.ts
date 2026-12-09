import type { TopicAnswer, TopicId } from "./legal-types";

/**
 * Topic-matching knowledge base. The chat engine scores the user's message
 * against these keyword lists (Vietnamese and Traditional Chinese) and returns
 * the matching entry; there is no hardcoded fallback answer.
 */
export const TOPIC_ANSWERS: Record<Exclude<TopicId, "general">, TopicAnswer> = {
  commuting: {
    topic: "commuting",
    citation: {
      zh: "勞工職業災害保險及保護法",
      vi: "Luật Bảo hiểm và Bảo vệ Tai nạn Chuyển nghề của Người lao động",
    },
    keywords: {
      zh: [
        "職災",
        "通勤災害",
        "通勤",
        "上下班",
        "交通事故",
        "車禍",
        "工傷",
        "受傷",
        "公傷病假",
        "醫療費用",
      ],
      vi: [
        "tai nạn lao động",
        "tai nan lao dong",
        "ngã xe",
        "nga xe",
        "đi làm bị thương",
        "di lam bi thuong",
        "đi làm",
        "tai nạn",
        "tai nan",
        "xe máy",
        "xe may",
        "công tác",
        "thương tật",
        "việc bị thương",
        "chấn thương",
      ],
    },
    summary: {
      zh: "上下班途中發生交通事故，若屬「日常通勤的合理路線」且非故意行為，可視為職業災害。",
      vi: "Tai nạn giao thông trên đường đi làm về nhà, nếu thuộc tuyến đường hợp lý hằng ngày và không do cố ý, có thể được coi là tai nạn chuyển nghề.",
    },
    advice: {
      zh: [
        "只要是在「合理通勤路線」上、往返居住地與工作場所途中發生的事故，且非出於故意或犯罪行為，即可申請職業災害給付。",
        "雇主應自事故當日起給予「公傷病假」，公傷病假期間不得視為缺勤、扣薪或解僱。",
        "醫療費用：可向勞保局申請職業傷害醫療給付，符合規定的醫療費用由勞工職業災害保險給付。",
        "請保留：診斷證明、就醫收據、交通事故證明（如報警紀錄）、出勤紀錄，作為申請憑證。",
      ],
      vi: [
        "Chỉ cần tai nạn xảy ra trên \"tuyến đường hợp lý\" giữa nơi cư trú và nơi làm việc, và không do cố ý hoặc phạm tội, bạn có thể xin trợ cấp tai nạn chuyển nghề.",
        "Chủ sử dụng lao động phải cấp \"nghỉ ốm do thương tích công việc\" (公傷病假) kể từ ngày xảy ra tai nạn; thời gian này không được tính là nghỉ không phép, trừ lương hoặc sa thải.",
        "Chi phí y tế: có thể xin trợ cấp điều trị thương tích nghề nghiệp từ Cục Bảo hiểm Lao động; chi phí y tế theo quy định được chi trả từ bảo hiểm tai nạn chuyển nghề.",
        "Hãy giữ: giấy chẩn đoán, hóa đơn khám bệnh, biên bản tai nạn giao thông (nếu có báo cảnh sát), và hồ sơ chấm công làm bằng chứng xin trợ cấp.",
      ],
    },
  },
  documents: {
    topic: "documents",
    citation: {
      zh: "就業服務法",
      vi: "Luật Dịch vụ Việc làm",
      article: { zh: "第 5 條", vi: "Điều 5" },
    },
    keywords: {
      zh: ["扣留護照", "扣護照", "護照", "居留證", "外僑居留證", "證件", "押證件", "保管證件"],
      vi: [
        "giữ hộ chiếu",
        "giu ho chieu",
        "giữ thẻ cư trú",
        "giu the cu tru",
        "thẻ cư trú",
        "the cu tru",
        "giữ giấy tờ",
        "giu giay to",
        "giữ giấy tờ tùy thân",
        "hộ chiếu",
        "ho chieu",
        "đăng ký tạm trú",
      ],
    },
    summary: {
      zh: "雇主不得扣留外籍勞工的護照、居留證等證件，違反者將被處罰。",
      vi: "Chủ sử dụng lao động không được giữ hộ chiếu, thẻ cư trú của lao động nước ngoài; vi phạm sẽ bị phạt.",
    },
    advice: {
      zh: [
        "依《就業服務法》第 5 條，雇主聘僱員工不得扣留他人身分證件（包含護照、居留證），也不得收取不當財物或要求不公平的違約金。",
        "扣留護照或居留證是違法行為，可向當地勞工主管機關（1955 勞工諮詢申訴專線）或移民署（內政部移民署 1990 專線）申訴。",
        "證件必須隨時由本人保管；雇主「代為保管」且無法隨時取回，同樣構成違法扣留。",
        "申訴時不須擔心被解僱：依法提出申訴的勞工受到保護，雇主不得報復。",
      ],
      vi: [
        "Theo Điều 5 Luật Dịch vụ Việc làm, chủ sử dụng lao động không được giữ giấy tờ tùy thân của người khác (bao gồm hộ chiếu, thẻ cư trú), không được nhận tài sản bất hợp pháp hoặc yêu cầu tiền phạt vỡ hợp đồng không công bằng.",
        "Giữ hộ chiếu hoặc thẻ cư trú là hành vi vi phạm pháp luật; có thể khiếu nại đến cơ quan lao động địa phương (đường dây nóng 1955) hoặc Cục Nhập cư (đường dây nóng 1990).",
        "Giấy tờ phải do chính bạn giữ mọi lúc; chủ sử dụng lao động \"giữ hộ\" mà không thể nhận lại bất cứ lúc nào cũng cấu thành tội giữ trái phép.",
        "Khi khiếu nại, bạn không cần lo bị sa thải: người lao động khiếu nại theo luật được bảo vệ, chủ sử dụng lao động không được trả thù.",
      ],
    },
  },
  overtime: {
    topic: "overtime",
    citation: {
      zh: "勞動基準法",
      vi: "Luật Chuẩn mực Lao động",
    },
    keywords: {
      zh: [
        "加班費",
        "加班",
        "工時",
        "工作時數",
        "扣薪",
        "扣工資",
        "減薪",
        "特休",
        "休假",
        "休假日",
        "超過工時",
      ],
      vi: [
        "tăng ca",
        "tang ca",
        "quá 20 tiếng",
        "qua 20 tieng",
        "trừ lương",
        "tru luong",
        "giảm lương",
        "giam luong",
        "giờ làm",
        "gio lam",
        "làm thêm giờ",
        "lam them gio",
        "tiền giờ công",
        "tien gio cong",
        "nghỉ phép",
        "nghi phep",
        "trượt công",
        "truot cong",
      ],
    },
    summary: {
      zh: "加班需事先同意並依《勞動基準法》計算加班費；國際學生每學期工時上限 20 小時/週。",
      vi: "Làm thêm giờ phải được đồng ý trước và tính lương theo Luật Chuẩn mực Lao động; sinh viên quốc tế giới hạn 20 giờ/tuần mỗi học kỳ.",
    },
    advice: {
      zh: [
        "依《勞動基準法》第 24 條，加班費計算：前 2 小時為平日每小時工資的 1.34 倍，第 3 小時起為 1.67 倍。",
        "雇主不得未經同意要求加班，也不得以「補休」完全取代加班費（補休須經勞工同意）。",
        "工資不得任意扣減：除非有法律依據（如所得稅、勞保自負額）或經勞工同意，扣薪即屬違法，可向勞工局申訴（1955）。",
        "國際學生（僑外生）在校期間打工：每週工時上限 20 小時（寒暑假除外），超過將影響工作許可資格。",
      ],
      vi: [
        "Theo Điều 24 Luật Chuẩn mực Lao động, tiền làm thêm giờ: 2 giờ đầu tính 1,34 lần lương mỗi giờ ngày thường, từ giờ thứ 3 tính 1,67 lần.",
        "Chủ sử dụng lao động không được yêu cầu tăng ca khi chưa được đồng ý, cũng không được lấy \"nghỉ bù\" thay hoàn toàn cho tiền làm thêm (nghỉ bù phải được người lao động đồng ý).",
        "Không được trừ lương tùy tiện: trừ khi có căn cứ pháp lý (thuế TNCN, phần bảo hiểm tự đóng) hoặc được người lao động đồng ý, trừ lương là vi phạm, có thể khiếu nại lên Sở Lao động (1955).",
        "Sinh viên quốc tế đi làm thêm trong thời gian học: giới hạn 20 giờ mỗi tuần (trừ nghỉ hè, nghỉ đông), vượt quá sẽ ảnh hưởng tư cách giấy phép làm việc.",
      ],
    },
  },
} as const;

/** Escape special regex characters in a keyword (e.g. "20 tiếng"). */
function escapeKeyword(keyword: string): string {
  return keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Match a user message to a topic using keyword scoring, independent of
 * language: Vietnamese and Traditional Chinese keywords are scored together,
 * and the topic with the most keyword hits wins. Accented and unaccented
 * Vietnamese forms are both provided in the keyword lists.
 */
export function matchTopic(message: string): TopicId {
  const normalized = message.toLowerCase().normalize("NFC");

  const scores: { topic: TopicId; score: number }[] = Object.entries(
    TOPIC_ANSWERS
  ).map(([topic, answer]) => {
    const keywords = [...answer.keywords.zh, ...answer.keywords.vi];
    let score = 0;
    for (const keyword of keywords) {
      if (normalized.includes(keyword.toLowerCase())) {
        // Longer keyword matches are stronger signals (e.g. "tai nạn lao động"
        // beats "tai nạn").
        score += keyword.length;
      }
    }
    return { topic: topic as TopicId, score };
  });

  scores.sort((a, b) => b.score - a.score);
  return scores[0].score > 0 ? scores[0].topic : "general";
}

export function getTopicAnswer(topic: TopicId): TopicAnswer | null {
  if (topic === "general") return null;
  return TOPIC_ANSWERS[topic];
}
