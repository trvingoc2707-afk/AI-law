import type { TopicAnswer, TopicId } from "./legal-types";

/**
 * Topic-matching knowledge base. The chat engine scores the user's message
 * against these keyword lists (Vietnamese and Traditional Chinese) and returns
 * the matching entry; there is no hardcoded fallback answer.
 */
export const TOPIC_ANSWERS: Record<Exclude<TopicId, "general">, TopicAnswer> = {
  permit: {
    topic: "permit",
    citation: {
      zh: "就業服務法",
      vi: "Luật Dịch vụ Việc làm",
      article: { zh: "第 43、50 條", vi: "Điều 43, 50" },
    },
    keywords: {
      zh: ["工作證", "工作許可", "打工許可", "學生工作許可", "合法工作", "可以工作嗎", "打工"],
      vi: [
        "giấy phép lao động",
        "giay phep lao dong",
        "giấy phép làm việc",
        "giay phep lam viec",
        "work permit",
        "đi làm thêm",
        "di lam them",
        "làm thêm",
        "lam them",
        "được làm việc không",
        "duoc lam viec khong",
        "việc làm hợp pháp",
        "viec lam hop phap",
      ],
    },
    summary: {
      zh: "外國人在台工作須先取得工作許可；國際學生在校期間打工每週上限 20 小時（寒暑假除外）。",
      vi: "Người nước ngoài làm việc tại Đài Loan phải có giấy phép lao động; sinh viên quốc tế đi làm thêm trong học kỳ tối đa 20 giờ mỗi tuần (trừ nghỉ hè, nghỉ đông).",
    },
    advice: {
      zh: [
        "國際學生（僑外生）須申請「學生工作許可」，每次核發最長 6 個月，可向勞動部勞動力發展署申請。",
        "在校期間（學期中）每週工作上限 20 小時；寒暑假不受此限，可全職工作。",
        "研究所助理研究人員（含教學助理、研究助理）屬學習及訓練必要，不佔 20 小時額度。",
        "未經許可工作會被處罰，並可能被撤銷居留資格，切勿超時或無證打工。",
      ],
      vi: [
        "Sinh viên quốc tế phải xin \"giấy phép làm việc cho sinh viên\", cấp tối đa 6 tháng mỗi lần, nộp tại Cục Phát triển Lao động lực, Bộ Lao động.",
        "Trong học kỳ: giới hạn 20 giờ mỗi tuần; nghỉ hè, nghỉ đông không giới hạn, có thể làm toàn thời gian.",
        "Trợ lý nghiên cứu (trợ lý giảng dạy, trợ lý nghiên cứu) thuộc mục đích học tập và đào tạo, không tính vào 20 giờ.",
        "Làm việc không giấy phép sẽ bị phạt và có thể bị thu hồi tư cách cư trú — đừng làm việc quá giờ hay không có giấy phép.",
      ],
    },
    escalate: false,
  },
  overtime: {
    topic: "overtime",
    citation: {
      zh: "勞動基準法",
      vi: "Luật Chuẩn mực Lao động",
      article: { zh: "第 24、32 條", vi: "Điều 24, 32" },
    },
    keywords: {
      zh: ["加班費", "加班", "工時", "工作時數", "超過工時", "延長工時", "變形工時", "一例一休", "例假", "休息日"],
      vi: [
        "tăng ca",
        "tang ca",
        "làm thêm giờ",
        "lam them gio",
        "tiền giờ công",
        "tien gio cong",
        "giờ làm",
        "gio lam",
        "giờ công",
        "gio cong",
        "quá giờ",
        "qua gio",
        "nghỉ tuần",
        "nghi tuan",
      ],
    },
    summary: {
      zh: "加班須經勞工同意並依《勞動基準法》計算加班費；延長工時每月上限 46 小時。",
      vi: "Làm thêm giờ phải được người lao động đồng ý và tính lương theo Luật Chuẩn mực Lao động; giờ làm thêm tối đa 46 giờ mỗi tháng.",
    },
    advice: {
      zh: [
        "加班費計算（平日）：前 2 小時為每小時工資的 1.34 倍，第 3 小時起為 1.67 倍。",
        "休息日加班：前 2 小時 1.34 倍、第 3-8 小時 1.67 倍、第 9 小時起 2.67 倍。",
        "雇主不得未經同意要求加班，也不得以「補休」完全取代加班費（補休須經勞工同意，未補完應發加班費）。",
        "延長工時上限：每日不得超過 12 小時（連同正常工時），每月不得超過 46 小時。",
        "每 7 日中應有 2 日休息（一例一休）：例假非因特定事由不得上班，休息日加班應加倍給付。",
      ],
      vi: [
        "Tiền tăng ca ngày thường: 2 giờ đầu tính 1,34 lần lương mỗi giờ, từ giờ thứ 3 tính 1,67 lần.",
        "Tăng ca ngày nghỉ tuần: 2 giờ đầu 1,34 lần, giờ 3-8 tính 1,67 lần, từ giờ thứ 9 tính 2,67 lần.",
        "Chủ không được bắt tăng ca khi chưa được đồng ý, cũng không được dùng \"nghỉ bù\" thay hoàn toàn tiền tăng ca (nghỉ bù phải được bạn đồng ý; nếu chưa nghỉ bù hết thì phải trả tiền).",
        "Giới hạn giờ làm thêm: mỗi ngày không quá 12 giờ (gồm giờ làm chính thức), mỗi tháng không quá 46 giờ.",
        "Cứ 7 ngày phải có 2 ngày nghỉ: ngày nghỉ định kỳ (例假) không được bắt đi làm trừ trường hợp đặc biệt; ngày nghỉ hàng tuần đi làm phải trả lương gấp đôi.",
      ],
    },
    escalate: false,
  },
  wage: {
    topic: "wage",
    citation: {
      zh: "勞動基準法",
      vi: "Luật Chuẩn mực Lao động",
      article: { zh: "第 21、22、27 條", vi: "Điều 21, 22, 27" },
    },
    keywords: {
      zh: ["扣薪", "扣工資", "減薪", "最低工資", "基本工資", "欠薪", "延遲給薪", "積欠工資", "薪水沒發", "工資未付"],
      vi: [
        "trừ lương",
        "tru luong",
        "giảm lương",
        "giam luong",
        "lương tối thiểu",
        "luong toi thieu",
        "nợ lương",
        "no luong",
        "chậm trả lương",
        "cham tra luong",
        "không trả lương",
        "khong tra luong",
        "lương không phát",
        "luong khong phat",
        "trượt công",
        "truot cong",
        "tiền lương",
        "tien luong",
      ],
    },
    summary: {
      zh: "工資應全額直接給付、不得任意扣減；最低工資自 114 年起為每小時 190 元／每月 28,590 元，工資應按期給付。",
      vi: "Lương phải trả đủ, trực tiếp và không bị trừ tùy tiện; lương tối thiểu là 190 đài tệ/giờ hoặc 28.590 đài tệ/tháng, lương phải trả đúng kỳ hạn.",
    },
    advice: {
      zh: [
        "工資不得任意扣減：除非有法律依據（如所得稅、勞保自負額）或經勞工同意，扣薪即屬違法。",
        "「做壞東西要賠錢」「遲到扣雙倍」等單方面扣薪規定均屬違法，雇主僅能於特定條件下依法扣減。",
        "最低工資（2025 年起）：每小時 190 元、每月 28,590 元（本國與外籍勞工一致）。",
        "工資應全額、按期給付；雇主積欠工資，可向勞工局申請「積欠工資墊償」，並可依《勞動基準法》第 27 條限期命給付。",
        "申訴不須付費，且勞工申訴受法律保護，雇主不得報復。",
      ],
      vi: [
        "Không được trừ lương tùy tiện: trừ khi có căn cứ pháp luật (thuế TNCN, phần bảo hiểm tự đóng) hoặc được bạn đồng ý, trừ lương là vi phạm.",
        "Các quy định như \"làm hỏng hàng phải đền\", \"đi trễ phạt gấp đôi\" đều vi phạm pháp luật — chủ chỉ được trừ lương trong điều kiện luật định.",
        "Lương tối thiểu (từ 2025): 190 đài tệ/giờ, 28.590 đài tệ/tháng (áp dụng chung cho lao động bản địa và nước ngoài).",
        "Lương phải trả đủ và đúng kỳ hạn; nếu chủ nợ lương, bạn có thể xin \"trợ cấp tạm ứng tiền lương bị nợ\" từ Sở Lao động và yêu cầu cấp tại thời hạn trả theo Điều 27 Luật Chuẩn mực Lao động.",
        "Khiếu nại không mất phí, và người lao động khiếu nại được pháp luật bảo vệ — chủ không được trả thù.",
      ],
    },
    escalate: true,
  },
  leave: {
    topic: "leave",
    citation: {
      zh: "勞動基準法",
      vi: "Luật Chuẩn mực Lao động",
      article: { zh: "第 38、43 條；性別工作平等法", vi: "Điều 38, 43; Luật Bình đẳng Giới trong Lao động" },
    },
    keywords: {
      zh: ["病假", "事假", "特休", "年假", "休假", "請假", "喪假", "婚假", "產假", "生理假", "缺席扣薪", "請假扣錢", "扣雙倍"],
      vi: [
        "nghỉ ốm",
        "nghi om",
        "nghỉ phép",
        "nghi phep",
        "nghỉ việc riêng",
        "nghi viec rieng",
        "nghỉ phép năm",
        "nghi phep nam",
        "xin nghỉ",
        "xin nghi",
        "nghỉ đám tang",
        "nghi dam tang",
        "nghỉ thai sản",
        "nghi thai san",
        "khấu trừ ngày nghỉ",
        "khau tru ngay nghi",
        "nghỉ bị trừ lương",
        "nghi bi tru luong",
        "trừ lương gấp đôi",
        "tru luong gap doi",
      ],
    },
    summary: {
      zh: "病假（30 天內半薪）、事假（一年 14 天不給薪）、特休（年資 1 年起 3-15 天給薪）均有法定標準，雇主不得藉故扣薪。",
      vi: "Nghỉ ốm (30 ngày, nửa lương), nghỉ việc riêng (14 ngày/năm, không lương), nghỉ phép năm (3-15 ngày có lương theo thâm niên) đều theo chuẩn pháp luật — chủ không được lấy cớ trừ lương.",
    },
    advice: {
      zh: [
        "病假：普通病假一年內合計 30 天，雇主應發半薪；住院者合計 1 年 90 天，超過部分由醫師建議處理。",
        "事假：一年合計 14 天，事假期間不給薪（雇主可不發工資，但不得扣其他日薪）。",
        "特別休假：工作滿 1 年 3 天、3 年 7 天、5 年 14 天、10 年 21 天，未休完可折算工資，雇主應主動安排。",
        "產假：產前產後共 8 週，給薪；生理假每月 1 天，一年 3 天內不給薪、超過給半薪。",
        "以請假為由單方面扣「雙倍日薪」或「懲罰性扣款」均屬違法。",
      ],
      vi: [
        "Nghỉ ốm: tối đa 30 ngày mỗi năm với nửa lương; nhập viện tối đa 90 ngày/năm, phần vượt quá xử lý theo đề nghị bác sĩ.",
        "Nghỉ việc riêng: tối đa 14 ngày mỗi năm, không lương (chủ không trả ngày đó, nhưng không được trừ ngày lương khác).",
        "Nghỉ phép năm: làm đủ 1 năm 3 ngày, 3 năm 7 ngày, 5 năm 14 ngày, 10 năm 21 ngày; chưa nghỉ hết được đổi thành tiền lương, chủ phải chủ động sắp xếp.",
        "Nghỉ thai sản: 8 tuần trước và sau sinh, có lương; nghỉ hàng tháng do chu kỳ: 1 ngày/tháng, 3 ngày đầu năm không lương, phần vượt quá nửa lương.",
        "Trừ \"lương gấp đôi\" hoặc phạt tiền vì nghỉ phép là hành vi vi phạm pháp luật.",
      ],
    },
    escalate: false,
  },
  resignation: {
    topic: "resignation",
    citation: {
      zh: "勞動基準法",
      vi: "Luật Chuẩn mực Lao động",
      article: { zh: "第 15、16 條", vi: "Điều 15, 16" },
    },
    keywords: {
      zh: ["離職", "辭職", "資遣", "解僱", "預告期", "違約金", "訓練費", "賠償金", "不做的話要賠", "扣一個月薪水"],
      vi: [
        "nghỉ việc",
        "nghi viec",
        "thôi việc",
        "thoi viec",
        "xin thôi việc",
        "xin thoi viec",
        "bị sa thải",
        "bi sai thai",
        "bảo hiểm thôi việc",
        "bao hiem thoi viec",
        "tiền bồi thường hợp đồng",
        "tien boi thuong hop dong",
        "phạt vỡ hợp đồng",
        "phat vo hop dong",
        "tiền đào tạo",
        "tien dao tao",
        "bồi thường học phí",
        "boi thuong hoc phi",
      ],
    },
    summary: {
      zh: "離職須依法預告（年資越久越長）；雇主不得任意要求「違約金」或「訓練費」作為離職條件。",
      vi: "Nghỉ việc phải báo trước theo luật (càng lâu thâm niên càng dài); chủ không được yêu cầu \"tiền phạt vỡ hợp đồng\" hoặc \"tiền đào tạo\" như điều kiện thôi việc.",
    },
    advice: {
      zh: [
        "預告期：年資 3 個月至 1 年為 10 天、1-3 年為 20 天、3 年以上為 30 天（越早通知越安全）。",
        "雇主僅在特定情形（如未服務滿一定期間、由雇主出資訓練且有書面約定）才可能要求賠償訓練費用，且金額須合理、遞減。",
        "單方面約定「提前離職要賠數月工資」的違約金條款，法院多認定過高而無效，不必因害怕賠償而不敢離職。",
        "雇主扣留薪資或證件作為離職條件屬違法，可向勞工局申訴。",
        "被非法解僱可請求資遣費與確認僱傭關係存在。",
      ],
      vi: [
        "Thời hạn báo trước: thâm niên 3 tháng đến 1 năm là 10 ngày, 1-3 năm là 20 ngày, trên 3 năm là 30 ngày (báo càng sớm càng an toàn).",
        "Chủ chỉ có thể yêu cầu bồi thường phí đào tạo trong trường hợp nhất định (do chủ chi trả đào tạo và có thỏa thuận bằng văn bản), số tiền phải hợp lý và giảm dần theo thời gian.",
        "Các điều khoản \"nghỉ sớm phải đền nhiều tháng lương\" thường bị tòa án coi là quá cao và vô hiệu — đừng vì sợ đền bù mà không dám nghỉ việc.",
        "Chủ giữ lương hoặc giấy tờ làm điều kiện thôi việc là vi phạm pháp luật, có thể khiếu nại lên Sở Lao động.",
        "Bị sa thải trái pháp luật có thể yêu cầu tiền trợ cấp thôi việc và xác nhận quan hệ lao động vẫn tồn tại.",
      ],
    },
    escalate: true,
  },
  accident: {
    topic: "accident",
    citation: {
      zh: "勞工職業災害保險及保護法",
      vi: "Luật Bảo hiểm và Bảo vệ Tai nạn Chuyển nghề của Người lao động",
    },
    keywords: {
      zh: ["職災", "職業災害", "通勤災害", "通勤", "上下班", "交通事故", "車禍", "工傷", "受傷", "公傷病假", "醫療費用", "職業病", "事故"],
      vi: [
        "tai nạn lao động",
        "tai nan lao dong",
        "tai nạn chuyển nghề",
        "tai nan chuyen nghe",
        "ngã xe",
        "nga xe",
        "đi làm bị thương",
        "di lam bi thuong",
        "đi làm",
        "tai nạn",
        "tai nan",
        "xe máy",
        "xe may",
        "thương tật",
        "chấn thương",
        "chan thuong",
        "bệnh nghề nghiệp",
        "benh nghe nghiep",
        "chi phí y tế",
        "chi phi y te",
      ],
    },
    summary: {
      zh: "上下班途中發生交通事故，若屬「日常通勤的合理路線」且非故意行為，可視為職業災害，享有公傷病假與醫療給付。",
      vi: "Tai nạn giao thông trên đường đi làm về nhà, nếu thuộc tuyến đường hợp lý hằng ngày và không do cố ý, được coi là tai nạn chuyển nghề — được nghỉ ốm công việc và trợ cấp y tế.",
    },
    advice: {
      zh: [
        "只要是在「合理通勤路線」上、往返居住地與工作場所途中發生的事故，且非出於故意或犯罪行為，即可申請職業災害給付。",
        "雇主應自事故當日起給予「公傷病假」，公傷病假期間不得視為缺勤、扣薪或解僱。",
        "醫療費用：符合規定的醫療費用由勞工職業災害保險給付，無需自付（就醫時說明是職災）。",
        "請保留：診斷證明、就醫收據、交通事故證明（如報警紀錄）、出勤紀錄，作為申請憑證。",
        "若雇主未投保職災保險，仍須自行負擔同樣的給付責任，可直接向雇主請求。",
      ],
      vi: [
        "Chỉ cần tai nạn xảy ra trên \"tuyến đường hợp lý\" giữa nơi cư trú và nơi làm việc, và không do cố ý hoặc phạm tội, bạn có thể xin trợ cấp tai nạn chuyển nghề.",
        "Chủ sử dụng lao động phải cấp \"nghỉ ốm do thương tích công việc\" (公傷病假) kể từ ngày xảy ra tai nạn; thời gian này không được tính là nghỉ không phép, trừ lương hoặc sa thải.",
        "Chi phí y tế: chi phí hợp quy định do bảo hiểm tai nạn chuyển nghề chi trả, bạn không phải trả (nói rõ là tai nạn lao động khi khám).",
        "Hãy giữ: giấy chẩn đoán, hóa đơn khám bệnh, biên bản tai nạn giao thông (nếu có báo cảnh sát), hồ sơ chấm công làm bằng chứng.",
        "Nếu chủ chưa đóng bảo hiểm tai nạn, chủ vẫn phải chịu trách nhiệm chi trả như bảo hiểm — bạn có thể yêu cầu trực tiếp từ chủ.",
      ],
    },
    escalate: true,
  },
  documents: {
    topic: "documents",
    citation: {
      zh: "就業服務法",
      vi: "Luật Dịch vụ Việc làm",
      article: { zh: "第 5 條", vi: "Điều 5" },
    },
    keywords: {
      zh: ["扣留護照", "扣護照", "護照", "扣留", "扣押", "證件", "押證件", "保管證件", "扣押證件"],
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
        "giữ giấy tờ tùy thân",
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
        "Giấy tờ phải do chính bạn giữ mọi lúc; chủ \"giữ hộ\" mà không thể nhận lại bất cứ lúc nào cũng cấu thành giữ trái phép.",
        "Khi khiếu nại, bạn không cần lo bị sa thải: người lao động khiếu nại theo luật được bảo vệ, chủ không được trả thù.",
      ],
    },
    escalate: true,
  },
  arc: {
    topic: "arc",
    citation: {
      zh: "入出國及移民法；全民健康保險法",
      vi: "Luật Xuất nhập cảnh và Nhập cư; Luật Bảo hiểm Y tế toàn dân",
    },
    keywords: {
      zh: ["居留證延期", "居留證延期", "ARC", "延期居留", "畢業延期", "求職延期", "健保", "全民健保", "健康保險", "移民署", "居留資格", "居留證延期", "延期"],
      vi: [
        "gia hạn thẻ cư trú",
        "gia han the cu tru",
        "gia hạn ARC",
        "gia han arc",
        "thẻ cư trú hết hạn",
        "the cu tru het han",
        "sau khi tốt nghiệp",
        "sau khi tot nghiep",
        "tìm việc sau tốt nghiệp",
        "tim viec sau tot nghiep",
        "bảo hiểm y tế",
        "bao hiem y te",
        "y tế toàn dân",
        "y te toan dan",
        "cư trú",
        "cu tru",
      ],
    },
    summary: {
      zh: "居留證須在到期前辦理延期；畢業後可申請求職居留延長；外籍勞工在台居留滿 6 個月即應加入全民健保。",
      vi: "Thẻ cư trú phải gia hạn trước khi hết hạn; sau tốt nghiệp có thể xin gia hạn cư trú để tìm việc; lao động nước ngoài cư trú trên 6 tháng phải tham gia bảo hiểm y tế toàn dân.",
    },
    advice: {
      zh: [
        "居留證（ARC）應在到期前 30 天內，向內政部移民署（各服務站）申請延期，逾期居留會被罰款並影響未來申請。",
        "畢業後想留台找工作：可申請「求職居留延期」，最長延長 6 個月（取得工作許可後即可轉為工作居留）。",
        "全民健保：在台居留滿 6 個月（連續）即應由雇主或學校協助投保；一般上班族由雇主投保（雇主負擔 60%）。",
        "健保就醫自付額很低（門診掛號費約 50-150 元），住院與手術大部分由健保給付。",
        "若雇主未協助投保健保或勞保，屬違法行為，可向 1955 或移民署申訴。",
      ],
      vi: [
        "Thẻ cư trú (ARC) nên gia hạn trong vòng 30 ngày trước khi hết hạn tại các trạm phục vụ Cục Nhập cư; ở quá hạn sẽ bị phạt và ảnh hưởng hồ sơ sau này.",
        "Muốn ở lại Đài Loan tìm việc sau khi tốt nghiệp: có thể xin \"gia hạn cư trú để tìm việc\" tối đa 6 tháng (sau khi có giấy phép lao động sẽ chuyển sang cư trú làm việc).",
        "Bảo hiểm y tế toàn dân: cư trú liên tục đủ 6 tháng là phải tham gia, chủ hoặc trường hỗ trợ thủ tục; người đi làm do chủ đóng 60%.",
        "Chi phí khám bệnh khi có bảo hiểm rất thấp (phí khám ngoại khoa khoảng 50-150 đài tệ), viện phí và phẫu thuật phần lớn do bảo hiểm chi trả.",
        "Nếu chủ không đóng bảo hiểm y tế hoặc bảo hiểm lao động cho bạn là vi phạm, có thể khiếu nại 1955 hoặc Cục Nhập cư.",
      ],
    },
    escalate: false,
  },
} as const;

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
